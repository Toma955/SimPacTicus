import { useEffect, useState } from 'react'
import { acceptTerms, getCurrentTerms } from '../../api/legal.api'
import { useAuth } from '../../context/AuthContext'
import TermsDocumentView from './TermsDocumentView'

export default function TermsAcceptanceGate({ children }) {
  const { user, isPreview, refreshUser } = useAuth()
  const needsAcceptance = !isPreview && user?.termsStatus?.required && !user?.termsStatus?.accepted

  const [terms, setTerms] = useState(null)
  const [loading, setLoading] = useState(needsAcceptance)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    if (!needsAcceptance) {
      setLoading(false)
      return
    }

    setLoading(true)
    getCurrentTerms()
      .then(({ terms: doc }) => setTerms(doc))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [needsAcceptance])

  const handleAccept = async () => {
    if (!terms || !confirmed) return

    setSubmitting(true)
    setError('')
    try {
      await acceptTerms({ termsId: terms.id, termsVersion: terms.version })
      await refreshUser()
    } catch (err) {
      setError(err.message || 'Prihvaćanje uvjeta nije uspjelo.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!needsAcceptance) {
    return children
  }

  return (
    <div className="terms-gate">
      <div className="terms-gate-backdrop" aria-hidden />
      <div className="terms-gate-modal" role="dialog" aria-labelledby="terms-gate-title">
        <header className="terms-gate-header">
          <p className="stan-wizard-kicker">Prvi pristup</p>
          <h2 id="terms-gate-title">Uvjeti korištenja platforme</h2>
          <p className="muted">
            Prije korištenja SimPacTicus moraš pročitati i prihvatiti uvjete korištenja i ugovor o
            korištenju platforme.
          </p>
        </header>

        {loading && <p className="muted">Učitavanje uvjeta…</p>}

        {!loading && terms && (
          <>
            <div className="terms-gate-scroll">
              <TermsDocumentView terms={terms} compact />
            </div>

            <label className="stan-wizard-check stan-wizard-check--block terms-gate-confirm">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
              />
              <span>
                Pročitao/la sam i prihvaćam <strong>{terms.title}</strong> (verzija {terms.version}).
              </span>
            </label>
          </>
        )}

        {error && <p className="form-error">{error}</p>}

        <div className="terms-gate-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleAccept}
            disabled={submitting || !confirmed || !terms}
          >
            {submitting ? 'Spremanje…' : 'Prihvaćam uvjete'}
          </button>
        </div>
      </div>
    </div>
  )
}
