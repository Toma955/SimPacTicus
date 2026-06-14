import { useCallback, useEffect, useState } from 'react'
import { useLandlordObjects } from '../../../context/LandlordObjectsContext'
import { useAuth } from '../../../context/AuthContext'
import {
  CONTRACT_ACCESS_REQUIRED,
  PRE_CONTRACT_STEPS,
  AUTHORIZATION_TYPE,
  SIGNER_ROLE,
  getEmptyDeclarations,
  isAttestationComplete,
  isPaymentComplete,
} from '../../../constants/contractAccess'
import { CONTRACT_CREATION_PILOT } from '../../../constants/contractWizard'
import { DEMO_CONTRACT_OBJECT } from '../../../utils/contractTestData'
import {
  buildInitialConditionForm,
  validateConditionForm,
} from '../../../utils/conditionForm'
import { prepareConditionSnapshotForApi } from '../../../utils/conditionUpload'
import { readRoomPhotoFile } from '../../../utils/stanFiles'
import {
  getContractAccessConfig,
  payContractAccess,
  saveContractCondition,
  startContractAccessSession,
  submitContractAttestation,
} from '../../../api/contractAccess.api'
import ContractWizard from '../contract-wizard/ContractWizard'
import ObjectSelectStep from './ObjectSelectStep'
import StanConditionStep from './StanConditionStep'
import AttestationStep from './AttestationStep'
import PaymentGateStep from './PaymentGateStep'

function StepIndicator({ currentStep }) {
  return (
    <ol className="pre-contract-steps">
      {PRE_CONTRACT_STEPS.map((step) => (
        <li
          key={step.id}
          className={`pre-contract-step-indicator ${currentStep >= step.id ? 'pre-contract-step-indicator--active' : ''} ${currentStep === step.id ? 'pre-contract-step-indicator--current' : ''}`}
        >
          <span className="pre-contract-step-num">{step.id}</span>
          <div>
            <strong>{step.title}</strong>
            <span className="muted">{step.subtitle}</span>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function PreContractFlow({ onComplete, onCancel }) {
  const { isPreview } = useAuth()
  const { objects } = useLandlordObjects()
  const wizardObjects =
    objects.length > 0 ? objects : CONTRACT_CREATION_PILOT ? [DEMO_CONTRACT_OBJECT] : []

  const skipGate = isPreview || (!CONTRACT_ACCESS_REQUIRED && CONTRACT_CREATION_PILOT)

  const [step, setStep] = useState(1)
  const [objectPublicId, setObjectPublicId] = useState('')
  const [session, setSession] = useState(null)
  const [accessSessionId, setAccessSessionId] = useState(null)
  const [conditionForm, setConditionForm] = useState(null)
  const [declarations, setDeclarations] = useState(getEmptyDeclarations)
  const [signerRole, setSignerRole] = useState(SIGNER_ROLE.OWNER)
  const [authorizationType, setAuthorizationType] = useState(AUTHORIZATION_TYPE.IDENTITY)
  const [selectedProvider, setSelectedProvider] = useState('')
  const [config, setConfig] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [photoErrors, setPhotoErrors] = useState({})

  const selectedObject = wizardObjects.find((o) => o.id === objectPublicId)

  useEffect(() => {
    if (wizardObjects.length > 0 && !objectPublicId) {
      setObjectPublicId(wizardObjects[0].id)
    }
  }, [wizardObjects, objectPublicId])

  useEffect(() => {
    if (selectedObject && !conditionForm) {
      setConditionForm(buildInitialConditionForm(selectedObject))
    }
  }, [selectedObject, conditionForm])

  useEffect(() => {
    if (!skipGate) {
      getContractAccessConfig().then(setConfig).catch(() => {})
    }
  }, [skipGate])

  const handleSelectObject = (id) => {
    setObjectPublicId(id)
    const obj = wizardObjects.find((o) => o.id === id)
    setConditionForm(obj ? buildInitialConditionForm(obj) : null)
    setSession(null)
    setAccessSessionId(null)
    setDeclarations(getEmptyDeclarations())
  }

  const handleStartSession = useCallback(async () => {
    if (!objectPublicId) {
      setError('Odaberi stan.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const { session: created, reused } = await startContractAccessSession({ objectPublicId })
      setSession(created)
      setAccessSessionId(created.id)
      if (reused && created.conditionSnapshot) {
        setConditionForm(created.conditionSnapshot)
      }
      setStep(2)
    } catch (err) {
      setError(err.message || 'Sesija nije kreirana.')
    } finally {
      setLoading(false)
    }
  }, [objectPublicId])

  const handleConditionField = (e) => {
    const { name, value } = e.target
    setConditionForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleMeterChange = (index, field, value) => {
    setConditionForm((prev) => ({
      ...prev,
      meterReadings: prev.meterReadings.map((m, i) =>
        i === index ? { ...m, [field]: value } : m
      ),
    }))
  }

  const handleRoomChange = (index, field, value) => {
    setConditionForm((prev) => ({
      ...prev,
      roomNotes: prev.roomNotes.map((r, i) =>
        i === index ? { ...r, [field]: value } : r
      ),
    }))
  }

  const handleEquipmentChange = (index, field, value) => {
    setConditionForm((prev) => ({
      ...prev,
      equipmentNotes: prev.equipmentNotes.map((e, i) =>
        i === index ? { ...e, [field]: value } : e
      ),
    }))
  }

  const handlePhoto = async (setter, index, file) => {
    if (!file) {
      setter(index, null)
      return
    }
    try {
      const photo = await readRoomPhotoFile(file)
      setter(index, photo)
      setPhotoErrors((prev) => {
        const next = { ...prev }
        delete next[index]
        return next
      })
    } catch (err) {
      setPhotoErrors((prev) => ({ ...prev, [index]: err.message }))
    }
  }

  const setMeterPhoto = (index, photo) => {
    setConditionForm((prev) => ({
      ...prev,
      meterReadings: prev.meterReadings.map((m, i) =>
        i === index ? { ...m, photo: photo || null } : m
      ),
    }))
  }

  const setRoomPhoto = (index, photo) => {
    setConditionForm((prev) => ({
      ...prev,
      roomNotes: prev.roomNotes.map((r, i) =>
        i === index ? { ...r, photo: photo || null } : r
      ),
    }))
  }

  const setEquipmentPhoto = (index, photo) => {
    setConditionForm((prev) => ({
      ...prev,
      equipmentNotes: prev.equipmentNotes.map((e, i) =>
        i === index ? { ...e, photo: photo || null } : e
      ),
    }))
  }

  const handleSaveCondition = useCallback(async () => {
    const validationError = validateConditionForm(conditionForm)
    if (validationError) {
      setError(validationError)
      return
    }
    if (!accessSessionId) {
      setError('Sesija nije aktivna.')
      return
    }

    setLoading(true)
    setError('')
    try {
      const snapshot = isPreview
        ? conditionForm
        : await prepareConditionSnapshotForApi(conditionForm)
      const { session: updated } = await saveContractCondition(accessSessionId, snapshot)
      setSession(updated)
      setStep(3)
    } catch (err) {
      setError(err.message || 'Spremanje dokumentacije nije uspjelo.')
    } finally {
      setLoading(false)
    }
  }, [conditionForm, accessSessionId, isPreview])

  const handleAttestation = useCallback(async () => {
    if (!accessSessionId) return

    setLoading(true)
    setError('')
    try {
      const authType =
        signerRole === SIGNER_ROLE.ATTORNEY
          ? AUTHORIZATION_TYPE.POWER_OF_ATTORNEY
          : AUTHORIZATION_TYPE.IDENTITY

      const { session: updated } = await submitContractAttestation(accessSessionId, {
        declarations,
        authorizationType: authType,
        signerRole,
      })
      setSession(updated)

      if (isAttestationComplete(updated)) {
        setStep(4)
      }
    } catch (err) {
      setError(err.message || 'Jamstvo nije potvrđeno.')
    } finally {
      setLoading(false)
    }
  }, [accessSessionId, declarations, signerRole])

  const handlePay = useCallback(async () => {
    if (!session?.id || !selectedProvider) return

    setLoading(true)
    setError('')
    try {
      const { session: paid } = await payContractAccess(session.id, {
        provider: selectedProvider,
      })
      setSession(paid)
      if (isPaymentComplete(paid)) {
        setStep(5)
      }
    } catch (err) {
      setError(err.message || 'Plaćanje nije uspjelo.')
    } finally {
      setLoading(false)
    }
  }, [session, selectedProvider])

  if (skipGate) {
    return (
      <ContractWizard
        onComplete={onComplete}
        onCancel={onCancel}
        objectPublicId={objectPublicId}
      />
    )
  }

  if (step === 5 && isPaymentComplete(session)) {
    return (
      <div className="pre-contract-flow">
        <StepIndicator currentStep={5} />
        <ContractWizard
          onComplete={onComplete}
          onCancel={onCancel}
          objectPublicId={objectPublicId}
          accessSessionId={accessSessionId}
        />
      </div>
    )
  }

  return (
    <div className="pre-contract-flow">
      <header className="pre-contract-header">
        <p className="stan-wizard-kicker">Priprema ugovora</p>
        <h2>Prije sklapanja ugovora</h2>
        <p className="muted">
          Odabir stana → dokumentacija stanja → jamstvo vlasnika → plaćanje → ugovor.
        </p>
      </header>

      <StepIndicator currentStep={step} />

      {step === 1 && (
        <ObjectSelectStep
          objects={wizardObjects}
          objectPublicId={objectPublicId}
          onSelect={handleSelectObject}
          onContinue={handleStartSession}
          loading={loading}
          error={error}
        />
      )}

      {step === 2 && conditionForm && (
        <StanConditionStep
          form={conditionForm}
          onChange={handleConditionField}
          onMeterChange={handleMeterChange}
          onRoomChange={handleRoomChange}
          onEquipmentChange={handleEquipmentChange}
          onMeterPhoto={(i, f) => handlePhoto(setMeterPhoto, i, f)}
          onRoomPhoto={(i, f) => handlePhoto(setRoomPhoto, i, f)}
          onEquipmentPhoto={(i, f) => handlePhoto(setEquipmentPhoto, i, f)}
          onAddConditionPhoto={async (file) => {
            try {
              const photo = await readRoomPhotoFile(file)
              setConditionForm((prev) => ({
                ...prev,
                conditionPhotos: [...(prev.conditionPhotos || []), photo],
              }))
            } catch (err) {
              setError(err.message)
            }
          }}
          onRemoveConditionPhoto={(index) => {
            setConditionForm((prev) => ({
              ...prev,
              conditionPhotos: prev.conditionPhotos.filter((_, i) => i !== index),
            }))
          }}
          onContinue={handleSaveCondition}
          loading={loading}
          error={error}
          photoErrors={photoErrors}
        />
      )}

      {step === 3 && (
        <AttestationStep
          selectedObject={selectedObject}
          declarations={declarations}
          onDeclarationChange={(key, value) =>
            setDeclarations((prev) => ({ ...prev, [key]: value }))
          }
          signerRole={signerRole}
          onSignerRoleChange={setSignerRole}
          authorizationType={authorizationType}
          onAuthorizationChange={setAuthorizationType}
          ownershipChecks={session?.ownershipChecks}
          onSubmit={handleAttestation}
          loading={loading}
          error={error}
        />
      )}

      {step === 4 && isAttestationComplete(session) && (
        <PaymentGateStep
          session={session}
          selectedProvider={selectedProvider}
          onSelectProvider={setSelectedProvider}
          onPay={handlePay}
          loading={loading}
          error={error}
        />
      )}

      <div className="pre-contract-footer">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Odustani
        </button>
        {step > 1 && step < 5 && (
          <button type="button" className="btn btn-ghost" onClick={() => setStep((s) => s - 1)}>
            Natrag
          </button>
        )}
        {config?.paymentPilot && step === 4 && (
          <span className="muted pre-contract-pilot-tag">Pilot plaćanje</span>
        )}
      </div>
    </div>
  )
}
