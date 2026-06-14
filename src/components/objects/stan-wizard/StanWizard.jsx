import { useEffect, useState } from 'react'
import {
  STAN_SECTIONS,
  STAN_SECTION_COUNT,
  STAN_WIZARD_FREE_NAV,
  STAN_LOCATION_TYPE,
  buildStanPayload,
  createEmptyEquipmentItem,
  getInitialStanForm,
  getStanSection7Meta,
  isRenovationQuestionRequired,
  syncRoomDetails,
  validateStanWizardStep,
  canMeterBeShared,
  EQUIPMENT_CUSTOM_TYPE,
  HOUSE_RULES_TYPE,
} from '../../../constants/stanWizard'
import {
  FLOOR_KIND,
  getDefaultFloorNumber,
  normalizeFloorKind,
  normalizeMezzanineFloor,
} from '../../../constants/objects'
import {
  readOwnershipDocumentFile,
  readFloorPlanFile,
  readRoomPhotoFile,
  readWarrantyDocumentFile,
  readHouseRulesDocumentFile,
} from '../../../utils/stanFiles'
import { generateRandomStanForm } from '../../../utils/stanTestData'
import StanSectionNav from './StanSectionNav'
import {
  Step1Identifikacija,
  Step2Fizicke,
  Step3Tehnicki,
  Step4Mjerila,
  Step5Prostorije,
  Step6Oprema,
  Step7Zgrada,
  Step8Pravila,
  Step9Pregled,
} from './StanWizardSteps'

export default function StanWizard({ onSubmit, onCancel, disabled }) {
  const [section, setSection] = useState(1)
  const [maxUnlockedSection, setMaxUnlockedSection] = useState(
    STAN_WIZARD_FREE_NAV ? STAN_SECTION_COUNT : 1
  )
  const [form, setForm] = useState(getInitialStanForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [ownershipUploadError, setOwnershipUploadError] = useState('')
  const [floorPlanUploadError, setFloorPlanUploadError] = useState('')
  const [roomPhotoErrors, setRoomPhotoErrors] = useState({})
  const [equipmentWarrantyErrors, setEquipmentWarrantyErrors] = useState({})
  const [houseRulesUploadError, setHouseRulesUploadError] = useState('')

  useEffect(() => {
    setForm((prev) => {
      const count = Number(prev.roomCount)
      if (!count || prev.roomDetails.length === count) return prev
      return { ...prev, roomDetails: syncRoomDetails(prev.roomDetails, count) }
    })
  }, [form.roomCount])

  const currentMeta =
    section === 7 ? getStanSection7Meta(form.locationType) : STAN_SECTIONS[section - 1]
  const isLastSection = section === STAN_SECTION_COUNT

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => {
      const next = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }
      if (name === 'locationType') {
        next.inBuilding = value === STAN_LOCATION_TYPE.ZGRADA
      }
      if (name === 'yearBuilt') {
        const year = Number(type === 'checkbox' ? checked : value)
        if (year && !isRenovationQuestionRequired(year)) {
          next.hasMajorRenovation = false
          next.lastRenovationYear = ''
          next.renovationOver50Percent = false
        }
      }
      if (name === 'floorKind') {
        next.floorNumber = getDefaultFloorNumber(value)
      }
      if (name === 'roomCount') {
        next.roomDetails = syncRoomDetails(prev.roomDetails, value)
      }
      if (name === 'houseRulesType' && value === HOUSE_RULES_TYPE.STANDARD) {
        next.houseRulesDocument = null
      }
      return next
    })
  }

  const handleFloorNumberBlur = () => {
    setForm((prev) => {
      if (normalizeFloorKind(prev.floorKind) !== FLOOR_KIND.MEDUKAT) return prev
      return {
        ...prev,
        floorNumber: normalizeMezzanineFloor(prev.floorNumber),
      }
    })
  }

  const handleRoomChange = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      roomDetails: prev.roomDetails.map((room, i) =>
        i === index ? { ...room, [field]: value } : room
      ),
    }))
  }

  const handleMeterChange = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      meters: prev.meters.map((m, i) => {
        if (i !== index) return m
        const next = { ...m, [field]: value }
        if (field === 'type' && !canMeterBeShared(value)) {
          next.isShared = false
        }
        return next
      }),
    }))
  }

  const handleAddMeter = () => {
    setForm((prev) => ({
      ...prev,
      meters: [...prev.meters, { type: 'voda', serial: '', location: '', isShared: false }],
    }))
  }

  const handleRemoveMeter = (index) => {
    setForm((prev) => ({
      ...prev,
      meters: prev.meters.filter((_, i) => i !== index),
    }))
  }

  const handleAddEquipment = () => {
    setForm((prev) => ({
      ...prev,
      equipmentItems: [...prev.equipmentItems, createEmptyEquipmentItem()],
    }))
  }

  const handleRemoveEquipment = (index) => {
    setForm((prev) => ({
      ...prev,
      equipmentItems: prev.equipmentItems.filter((_, i) => i !== index),
    }))
    setEquipmentWarrantyErrors((prev) => {
      const next = { ...prev }
      delete next[index]
      return next
    })
  }

  const handleEquipmentChange = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      equipmentItems: prev.equipmentItems.map((item, i) => {
        if (i !== index) return item
        const next = { ...item, [field]: value }
        if (field === 'type' && value !== EQUIPMENT_CUSTOM_TYPE) {
          next.customName = ''
        }
        if (field === 'hasWarranty' && !value) {
          next.warrantyDocument = null
        }
        return next
      }),
    }))
    if (field === 'hasWarranty' && !value) {
      setEquipmentWarrantyErrors((prev) => {
        const next = { ...prev }
        delete next[index]
        return next
      })
    }
  }

  const handleEquipmentWarrantySelect = async (index, file) => {
    try {
      const warrantyDocument = await readWarrantyDocumentFile(file)
      setForm((prev) => ({
        ...prev,
        equipmentItems: prev.equipmentItems.map((item, i) =>
          i === index ? { ...item, warrantyDocument } : item
        ),
      }))
      setEquipmentWarrantyErrors((prev) => {
        const next = { ...prev }
        delete next[index]
        return next
      })
      setError('')
    } catch (err) {
      setEquipmentWarrantyErrors((prev) => ({ ...prev, [index]: err.message }))
    }
  }

  const handleEquipmentWarrantyRemove = (index) => {
    setForm((prev) => ({
      ...prev,
      equipmentItems: prev.equipmentItems.map((item, i) =>
        i === index ? { ...item, warrantyDocument: null } : item
      ),
    }))
    setEquipmentWarrantyErrors((prev) => {
      const next = { ...prev }
      delete next[index]
      return next
    })
  }

  const handleOwnershipDocumentSelect = async (file) => {
    try {
      const document = await readOwnershipDocumentFile(file)
      setForm((prev) => ({ ...prev, ownershipDocument: document }))
      setOwnershipUploadError('')
      setError('')
    } catch (err) {
      setOwnershipUploadError(err.message)
    }
  }

  const handleOwnershipDocumentRemove = () => {
    setForm((prev) => ({ ...prev, ownershipDocument: null }))
    setOwnershipUploadError('')
  }

  const handleFloorPlanSelect = async (file) => {
    try {
      const document = await readFloorPlanFile(file)
      setForm((prev) => ({ ...prev, floorPlanDocument: document }))
      setFloorPlanUploadError('')
      setError('')
    } catch (err) {
      setFloorPlanUploadError(err.message)
    }
  }

  const handleFloorPlanRemove = () => {
    setForm((prev) => ({ ...prev, floorPlanDocument: null }))
    setFloorPlanUploadError('')
  }

  const handleRoomPhotoSelect = async (index, file) => {
    try {
      const photo = await readRoomPhotoFile(file)
      setForm((prev) => ({
        ...prev,
        roomDetails: prev.roomDetails.map((room, i) =>
          i === index ? { ...room, photo } : room
        ),
      }))
      setRoomPhotoErrors((prev) => {
        const next = { ...prev }
        delete next[index]
        return next
      })
      setError('')
    } catch (err) {
      setRoomPhotoErrors((prev) => ({ ...prev, [index]: err.message }))
    }
  }

  const handleRoomPhotoRemove = (index) => {
    setForm((prev) => ({
      ...prev,
      roomDetails: prev.roomDetails.map((room, i) =>
        i === index ? { ...room, photo: null } : room
      ),
    }))
    setRoomPhotoErrors((prev) => {
      const next = { ...prev }
      delete next[index]
      return next
    })
  }

  const handleHouseRulesDocumentSelect = async (file) => {
    try {
      const document = await readHouseRulesDocumentFile(file)
      setForm((prev) => ({ ...prev, houseRulesDocument: document }))
      setHouseRulesUploadError('')
      setError('')
    } catch (err) {
      setHouseRulesUploadError(err.message)
    }
  }

  const handleHouseRulesDocumentRemove = () => {
    setForm((prev) => ({ ...prev, houseRulesDocument: null }))
    setHouseRulesUploadError('')
  }

  const submitFormData = async (formData, { autoVerify = false } = {}) => {
    for (let i = 1; i <= 8; i++) {
      const validationError = validateStanWizardStep(i, formData)
      if (validationError) {
        setError(validationError)
        setSection(i)
        return false
      }
    }
    setSubmitting(true)
    setError('')
    try {
      await onSubmit(buildStanPayload(formData, { autoVerify }))
      return true
    } catch (err) {
      setError(err.message || 'Slanje stana nije uspjelo.')
      return false
    } finally {
      setSubmitting(false)
    }
  }

  const handleFillTestData = async () => {
    const testForm = generateRandomStanForm()
    setForm(testForm)
    setError('')
    setOwnershipUploadError('')
    setFloorPlanUploadError('')
    setRoomPhotoErrors({})
    setEquipmentWarrantyErrors({})
    setHouseRulesUploadError('')
    setMaxUnlockedSection(STAN_SECTION_COUNT)
    await submitFormData(testForm, { autoVerify: true })
  }

  const goToSection = (nextSection) => {
    setError('')
    setSection(nextSection)
  }

  const goNext = () => {
    if (!STAN_WIZARD_FREE_NAV) {
      const validationError = validateStanWizardStep(section, form)
      if (validationError) {
        setError(validationError)
        return
      }
    }
    setError('')
    const next = Math.min(section + 1, STAN_SECTION_COUNT)
    setMaxUnlockedSection((prev) => Math.max(prev, next))
    setSection(next)
  }

  const goBack = () => {
    setError('')
    setSection((s) => Math.max(s - 1, 1))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await submitFormData(form)
  }

  const sectionProps = { form, onChange: handleChange, disabled: disabled || submitting }

  return (
    <div className="stan-wizard">
      <header className="stan-wizard-header">
        <p className="stan-wizard-kicker">Registracija stana</p>
        <h3>Stan podijeljen u {STAN_SECTION_COUNT} sekcija</h3>
        <p className="muted">
          {STAN_WIZARD_FREE_NAV ? (
            <>
              Pilot mod — slobodno pregledaj sve sekcije. Trenutno:{' '}
              <strong>{currentMeta.title}</strong>
            </>
          ) : (
            <>
              Popuni svaku sekciju redom. Trenutno: <strong>{currentMeta.title}</strong>
            </>
          )}
        </p>
      </header>

      <div className="stan-wizard-layout">
        <StanSectionNav
          activeSection={section}
          maxUnlockedSection={STAN_WIZARD_FREE_NAV ? STAN_SECTION_COUNT : maxUnlockedSection}
          onSelect={goToSection}
          locationType={form.locationType}
        />

        <div className="stan-wizard-main">
          <form
            className="stan-wizard-form"
            onSubmit={isLastSection ? handleSubmit : (e) => e.preventDefault()}
          >
            {section === 1 && (
              <Step1Identifikacija
                {...sectionProps}
                onOwnershipDocumentSelect={handleOwnershipDocumentSelect}
                onOwnershipDocumentRemove={handleOwnershipDocumentRemove}
                onFloorPlanSelect={handleFloorPlanSelect}
                onFloorPlanRemove={handleFloorPlanRemove}
                ownershipUploadError={ownershipUploadError}
                floorPlanUploadError={floorPlanUploadError}
              />
            )}
            {section === 2 && (
              <Step2Fizicke
                {...sectionProps}
                onFloorNumberBlur={handleFloorNumberBlur}
              />
            )}
            {section === 3 && <Step3Tehnicki {...sectionProps} />}
            {section === 4 && (
              <Step4Mjerila
                {...sectionProps}
                onMeterChange={handleMeterChange}
                onAddMeter={handleAddMeter}
                onRemoveMeter={handleRemoveMeter}
              />
            )}
            {section === 5 && (
              <Step5Prostorije
                {...sectionProps}
                onRoomChange={handleRoomChange}
                onRoomPhotoSelect={handleRoomPhotoSelect}
                onRoomPhotoRemove={handleRoomPhotoRemove}
                roomPhotoErrors={roomPhotoErrors}
              />
            )}
            {section === 6 && (
              <Step6Oprema
                form={form}
                onAddEquipment={handleAddEquipment}
                onRemoveEquipment={handleRemoveEquipment}
                onEquipmentChange={handleEquipmentChange}
                onEquipmentWarrantySelect={handleEquipmentWarrantySelect}
                onEquipmentWarrantyRemove={handleEquipmentWarrantyRemove}
                equipmentWarrantyErrors={equipmentWarrantyErrors}
                disabled={disabled || submitting}
              />
            )}
            {section === 7 && <Step7Zgrada {...sectionProps} />}
            {section === 8 && (
              <Step8Pravila
                {...sectionProps}
                onHouseRulesDocumentSelect={handleHouseRulesDocumentSelect}
                onHouseRulesDocumentRemove={handleHouseRulesDocumentRemove}
                houseRulesUploadError={houseRulesUploadError}
              />
            )}
            {section === 9 && <Step9Pregled form={form} />}

            {error && <p className="form-error">{error}</p>}

            <div className="stan-wizard-actions">
              {section > 1 && (
                <button type="button" className="btn btn-ghost" onClick={goBack} disabled={disabled || submitting}>
                  Prethodna sekcija
                </button>
              )}
              <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={disabled || submitting}>
                Odustani
              </button>
              {STAN_WIZARD_FREE_NAV && (
                <button
                  type="button"
                  className="btn btn-ghost stan-wizard-test-fill"
                  onClick={handleFillTestData}
                  disabled={disabled || submitting}
                >
                  Popuni i verificiraj
                </button>
              )}
              {!isLastSection ? (
                <button type="button" className="btn btn-primary" onClick={goNext} disabled={disabled || submitting}>
                  Sljedeća sekcija
                </button>
              ) : (
                <button type="submit" className="btn btn-primary" disabled={disabled || submitting}>
                  {submitting ? 'Slanje…' : 'Pošalji na verifikaciju'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
