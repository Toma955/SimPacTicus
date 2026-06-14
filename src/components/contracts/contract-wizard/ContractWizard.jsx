import { useEffect, useState } from 'react'
import { useAuth } from '../../../context/AuthContext'
import { useLandlordObjects } from '../../../context/LandlordObjectsContext'
import {
  CONTRACT_CREATION_PILOT,
  CONTRACT_SECTIONS,
  CONTRACT_SECTION_COUNT,
  getInitialAnswers,
  validateContractSection,
} from '../../../constants/contractWizard'
import {
  createContractDraft,
  finalizeContractDraft,
  previewContract,
} from '../../../api/contracts.api'
import { previewContractLocally } from '../../../utils/contractClauses'
import { DEMO_CONTRACT_OBJECT, getDemoContractAnswers } from '../../../utils/contractTestData'
import ContractSectionNav from './ContractSectionNav'
import { Step1Predmet, StepQuestions, StepPregled } from './ContractWizardSteps'

const CONTRACT_FREE_NAV = true

export default function ContractWizard({
  onComplete,
  onCancel,
  disabled,
  objectPublicId: initialObjectPublicId,
  accessSessionId,
}) {
  const { isPreview } = useAuth()
  const { objects } = useLandlordObjects()
  const wizardObjects =
    objects.length > 0
      ? objects
      : CONTRACT_CREATION_PILOT
        ? [DEMO_CONTRACT_OBJECT]
        : []

  const [section, setSection] = useState(1)
  const [maxUnlockedSection, setMaxUnlockedSection] = useState(
    CONTRACT_FREE_NAV ? CONTRACT_SECTION_COUNT : 1
  )
  const [objectPublicId, setObjectPublicId] = useState(initialObjectPublicId || '')
  const [answers, setAnswers] = useState(getInitialAnswers)
  const [articles, setArticles] = useState([])
  const [previewLoading, setPreviewLoading] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const currentMeta = CONTRACT_SECTIONS[section - 1]
  const isLastSection = section === CONTRACT_SECTION_COUNT
  const isDemoObject = objectPublicId === DEMO_CONTRACT_OBJECT.id

  useEffect(() => {
    if (initialObjectPublicId) {
      setObjectPublicId(initialObjectPublicId)
      return
    }
    if (CONTRACT_CREATION_PILOT && !objectPublicId && wizardObjects.length > 0) {
      setObjectPublicId(wizardObjects[0].id)
    }
  }, [wizardObjects, objectPublicId, initialObjectPublicId])

  useEffect(() => {
    if (section !== CONTRACT_SECTION_COUNT) return

    setPreviewLoading(true)
    const meta = { objectPublicId }

    for (let i = 1; i < CONTRACT_SECTION_COUNT; i++) {
      const validationError = validateContractSection(i, answers, meta)
      if (validationError) {
        setArticles([])
        setPreviewLoading(false)
        return
      }
    }

    if (isPreview) {
      setArticles(previewContractLocally(answers).articles)
      setPreviewLoading(false)
      return
    }

    previewContract({ answers, objectPublicId })
      .then((data) => setArticles(data.articles || []))
      .catch(() => setArticles(previewContractLocally(answers).articles))
      .finally(() => setPreviewLoading(false))
  }, [section, answers, objectPublicId, isPreview])

  const handleAnswerChange = (key, value) => {
    setAnswers((prev) => ({ ...prev, [key]: value }))
  }

  const goToSection = (nextSection) => {
    setError('')
    setSection(nextSection)
  }

  const goNext = () => {
    if (!CONTRACT_FREE_NAV) {
      const validationError = validateContractSection(section, answers, { objectPublicId })
      if (validationError) {
        setError(validationError)
        return
      }
    }
    setError('')
    const next = Math.min(section + 1, CONTRACT_SECTION_COUNT)
    setMaxUnlockedSection((prev) => Math.max(prev, next))
    setSection(next)
  }

  const goBack = () => {
    setError('')
    setSection((s) => Math.max(s - 1, 1))
  }

  const handleFillDemo = () => {
    setAnswers(getDemoContractAnswers())
    if (!objectPublicId && wizardObjects[0]) {
      setObjectPublicId(wizardObjects[0].id)
    }
    setError('')
    setMaxUnlockedSection(CONTRACT_SECTION_COUNT)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    for (let i = 1; i < CONTRACT_SECTION_COUNT; i++) {
      const validationError = validateContractSection(i, answers, { objectPublicId })
      if (validationError) {
        setError(validationError)
        setSection(i)
        return
      }
    }

    setSubmitting(true)
    setError('')

    try {
      if (isPreview || isDemoObject) {
        onComplete?.({
          id: `ctr_preview_${Date.now()}`,
          status: 'pending',
          statusLabel: 'Na potpis',
          objectPublicId,
          answers,
          articles: previewContractLocally(answers).articles,
        })
        return
      }

      const { contract } = await createContractDraft({
        objectPublicId,
        answers,
        accessSessionId,
      })
      const { contract: finalized } = await finalizeContractDraft(contract.id, {
        objectPublicId,
        answers,
      })
      onComplete?.(finalized)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="stan-wizard contract-wizard">
      <header className="stan-wizard-header">
        <p className="stan-wizard-kicker">Kreiranje ugovora</p>
        <h3>Ugovor u {CONTRACT_SECTION_COUNT} sekcija</h3>
        <p className="muted">
          {CONTRACT_CREATION_PILOT && (
            <>Pilot mod — slobodno pregledaj sve sekcije. </>
          )}
          Upitnik s odgovorima — svaki odgovor automatski umeće članke i klauzule. Trenutno:{' '}
          <strong>{currentMeta.title}</strong>
        </p>
      </header>

      <div className="stan-wizard-layout">
        <ContractSectionNav
          activeSection={section}
          maxUnlockedSection={CONTRACT_FREE_NAV ? CONTRACT_SECTION_COUNT : maxUnlockedSection}
          onSelect={goToSection}
        />

        <div className="stan-wizard-main">
          <form className="stan-wizard-form" onSubmit={isLastSection ? handleSubmit : (e) => e.preventDefault()}>
            {section === 1 && (
              <Step1Predmet
                objects={wizardObjects}
                objectPublicId={objectPublicId}
                onObjectChange={setObjectPublicId}
                answers={answers}
                onAnswerChange={handleAnswerChange}
                disabled={disabled || submitting}
              />
            )}
            {section >= 2 && section <= 6 && (
              <StepQuestions
                sectionId={section}
                answers={answers}
                onAnswerChange={handleAnswerChange}
                disabled={disabled || submitting}
              />
            )}
            {section === 7 && (
              <StepPregled
                objectPublicId={objectPublicId}
                objects={wizardObjects}
                articles={articles}
                loading={previewLoading}
              />
            )}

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
              {CONTRACT_CREATION_PILOT && (
                <button
                  type="button"
                  className="btn btn-ghost stan-wizard-test-fill"
                  onClick={handleFillDemo}
                  disabled={disabled || submitting}
                >
                  Popuni demo odgovore
                </button>
              )}
              {!isLastSection ? (
                <button type="button" className="btn btn-primary" onClick={goNext} disabled={disabled || submitting}>
                  Sljedeća sekcija
                </button>
              ) : (
                <button type="submit" className="btn btn-primary" disabled={disabled || submitting}>
                  {submitting ? 'Spremanje…' : 'Spremi ugovor (nacrt → na potpis)'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
