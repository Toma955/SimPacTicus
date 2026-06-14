import { useEffect, useState } from 'react'
import { getTermsByAudience } from '../../api/legal.api'
import TermsDocumentView from '../legal/TermsDocumentView'

export default function PrivateRegisterTermsStep({
  audience,
  active = true,
  error,
  submitting,
  onBack,
  onSubmit,
  subtitle = 'Pročitaj uvjete i prihvati ih kako bi dovršio/la registraciju privatnog korisnika.',
  submitLabel = 'Kreiraj privatni account',
}) {
  const [terms, setTerms] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    if (!active) return undefined

    setLoading(true)
    setLoadError('')
    setConfirmed(false)
    getTermsByAudience(audience)
      .then(({ terms: doc }) => setTerms(doc))
      .catch((err) => setLoadError(err.message))
      .finally(() => setLoading(false))
  }, [audience, active])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!terms || !confirmed) return
    onSubmit(terms)
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form register-terms-step">
      <button type="button" className="register-type-back" onClick={onBack} disabled={submitting}>
        ← Natrag na podatke
      </button>

      <div className="register-terms-step-header">
        <h2 className="register-terms-step-title">Uvjeti korištenja platforme</h2>
        <p className="muted">{subtitle}</p>
      </div>

      {loading && <p className="muted">Učitavanje uvjeta…</p>}
      {loadError && <p className="form-error">{loadError}</p>}

      {!loading && terms && (
        <>
          <div className="register-terms-scroll">
            <TermsDocumentView terms={terms} compact />
          </div>

          <label className="stan-wizard-check stan-wizard-check--block register-terms-confirm">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              disabled={submitting}
            />
            <span>
              Pročitao/la sam i prihvaćam <strong>{terms.title}</strong> (verzija {terms.version}).
            </span>
          </label>
        </>
      )}

      {error && <p className="form-error">{error}</p>}

      <button
        type="submit"
        className="btn btn-primary btn-block"
        disabled={submitting || !confirmed || !terms}
      >
        {submitting ? 'Kreiranje...' : submitLabel}
      </button>
    </form>
  )
}
