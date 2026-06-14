import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { acceptTerms } from '../api/legal.api'
import { useAuth } from '../context/AuthContext'
import { useRegisterOptions } from '../hooks/useRegisterOptions'
import AuthCard from '../components/auth/AuthCard'
import BusinessRegisterForm from '../components/auth/BusinessRegisterForm'
import PreviewLoginButtons from '../components/auth/PreviewLoginButtons'
import PrivateRegisterForm from '../components/auth/PrivateRegisterForm'
import PrivateRegisterTermsStep from '../components/auth/PrivateRegisterTermsStep'
import RegisterTypeToggle from '../components/auth/RegisterTypeToggle'
import { getDefaultDashboardPath } from '../constants/dashboardNav'
import {
  buildBusinessRegisterPayload,
  buildPrivateRegisterPayload,
  BUSINESS_REGISTER_INITIAL,
  BUSINESS_REGISTER_ROLE,
  BUSINESS_REGISTER_STEPS,
  getTermsAudienceForRegisterRole,
  PRIVATE_REGISTER_INITIAL,
  PRIVATE_REGISTER_STEPS,
  REGISTRATION_TYPES,
  validateBusinessRegisterDetails,
  validatePrivateRegisterDetails,
} from '../constants/register'

export default function RegisterPage() {
  const { register, isAuthenticated, user } = useAuth()
  const { options: registerOptions } = useRegisterOptions()
  const navigate = useNavigate()
  const [registrationType, setRegistrationType] = useState(REGISTRATION_TYPES.PRIVATE)
  const [privateStep, setPrivateStep] = useState(PRIVATE_REGISTER_STEPS.DETAILS)
  const [businessStep, setBusinessStep] = useState(BUSINESS_REGISTER_STEPS.DETAILS)
  const [privateForm, setPrivateForm] = useState(PRIVATE_REGISTER_INITIAL)
  const [businessForm, setBusinessForm] = useState(BUSINESS_REGISTER_INITIAL)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const isBusiness = registrationType === REGISTRATION_TYPES.BUSINESS
  const isPrivateTermsStep = !isBusiness && privateStep === PRIVATE_REGISTER_STEPS.TERMS
  const isBusinessTermsStep = isBusiness && businessStep === BUSINESS_REGISTER_STEPS.TERMS
  const isTermsStep = isPrivateTermsStep || isBusinessTermsStep

  const handleTypeChange = (type) => {
    setRegistrationType(type)
    setPrivateStep(PRIVATE_REGISTER_STEPS.DETAILS)
    setBusinessStep(BUSINESS_REGISTER_STEPS.DETAILS)
    setError('')
  }

  const handlePrivateChange = (e) => {
    setPrivateForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleBusinessChange = (e) => {
    setBusinessForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handlePrivateContinue = () => {
    const validationError = validatePrivateRegisterDetails(privateForm)
    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    setPrivateStep(PRIVATE_REGISTER_STEPS.TERMS)
  }

  const handleBusinessContinue = () => {
    const validationError = validateBusinessRegisterDetails(businessForm)
    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    setBusinessStep(BUSINESS_REGISTER_STEPS.TERMS)
  }

  const handlePrivateTermsSubmit = async (terms) => {
    setError('')
    setSubmitting(true)

    try {
      const registeredUser = await register(buildPrivateRegisterPayload(privateForm))
      await acceptTerms({ termsId: terms.id, termsVersion: terms.version })
      navigate(getDefaultDashboardPath(registeredUser.role))
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleBusinessTermsSubmit = async (terms) => {
    setError('')
    setSubmitting(true)

    try {
      const registeredUser = await register(buildBusinessRegisterPayload(businessForm))
      await acceptTerms({ termsId: terms.id, termsVersion: terms.version })
      navigate(getDefaultDashboardPath(registeredUser.role))
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (isAuthenticated) return <Navigate to={getDefaultDashboardPath(user?.role)} replace />

  return (
    <AuthCard
      mode="register"
      title="Registracija"
      showEyebrow={false}
      showSocial={!submitting && !isTermsStep}
      footer={
        !submitting && (
          <>
            Već imaš account? <Link to="/login">Prijavi se</Link>
          </>
        )
      }
    >
      <RegisterTypeToggle
        value={registrationType}
        onChange={handleTypeChange}
        disabled={submitting || isTermsStep}
      />

      {submitting ? (
        <div className="auth-progress" role="status" aria-live="polite">
          <div className="preloader-bar">
            <div className="preloader-bar-fill" />
          </div>
        </div>
      ) : (
        <>
          <div className="register-form-slider">
            <div
              className={`register-form-track ${isBusiness ? 'register-form-track--business' : ''}`}
            >
              <div className="register-form-panel" aria-hidden={isBusiness}>
                <div
                  className={`register-private-steps ${
                    isPrivateTermsStep ? 'register-private-steps--terms' : ''
                  }`.trim()}
                >
                  <div className="register-private-track">
                    <div className="register-private-panel">
                      <PrivateRegisterForm
                        form={privateForm}
                        error={
                          privateStep === PRIVATE_REGISTER_STEPS.DETAILS ? error : ''
                        }
                        submitting={submitting}
                        genderOptions={registerOptions.genderOptions}
                        privateRoles={registerOptions.privateRoles}
                        onChange={handlePrivateChange}
                        onContinue={handlePrivateContinue}
                      />
                    </div>

                    <div className="register-private-panel">
                      <PrivateRegisterTermsStep
                        active={isPrivateTermsStep}
                        audience={getTermsAudienceForRegisterRole(privateForm.role)}
                        error={
                          privateStep === PRIVATE_REGISTER_STEPS.TERMS ? error : ''
                        }
                        submitting={submitting}
                        onBack={() => {
                          setPrivateStep(PRIVATE_REGISTER_STEPS.DETAILS)
                          setError('')
                        }}
                        onSubmit={handlePrivateTermsSubmit}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="register-form-panel" aria-hidden={!isBusiness}>
                <div
                  className={`register-private-steps ${
                    isBusinessTermsStep ? 'register-private-steps--terms' : ''
                  }`.trim()}
                >
                  <div className="register-private-track">
                    <div className="register-private-panel">
                      <BusinessRegisterForm
                        form={businessForm}
                        error={
                          businessStep === BUSINESS_REGISTER_STEPS.DETAILS ? error : ''
                        }
                        submitting={submitting}
                        legalEntityGroups={registerOptions.legalEntityGroups}
                        onChange={handleBusinessChange}
                        onContinue={handleBusinessContinue}
                      />
                    </div>

                    <div className="register-private-panel">
                      <PrivateRegisterTermsStep
                        active={isBusinessTermsStep}
                        audience={getTermsAudienceForRegisterRole(BUSINESS_REGISTER_ROLE)}
                        error={
                          businessStep === BUSINESS_REGISTER_STEPS.TERMS ? error : ''
                        }
                        submitting={submitting}
                        subtitle="Pročitaj uvjete i prihvati ih kako bi dovršio/la registraciju poslovnog korisnika."
                        submitLabel="Kreiraj poslovni account"
                        onBack={() => {
                          setBusinessStep(BUSINESS_REGISTER_STEPS.DETAILS)
                          setError('')
                        }}
                        onSubmit={handleBusinessTermsSubmit}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {!isTermsStep && <PreviewLoginButtons />}
        </>
      )}
    </AuthCard>
  )
}
