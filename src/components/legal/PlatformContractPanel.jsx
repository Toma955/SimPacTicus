import { useEffect, useState } from 'react'
import { fetchTermsPdfBlob } from '../../api/legal.api'
import { useAuth } from '../../context/AuthContext'
import { formatTermsAcceptedAt } from '../../constants/platformTerms'

export default function PlatformContractPanel({ open = false, onOpenChange }) {
  const { user } = useAuth()
  const [pdfUrl, setPdfUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const acceptance = user?.termsStatus?.acceptance
  const isOpen = open

  useEffect(() => {
    if (!isOpen) return undefined

    let objectUrl = null
    setLoading(true)
    setError('')

    fetchTermsPdfBlob()
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob)
        setPdfUrl(objectUrl)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl)
      setPdfUrl(null)
    }
  }, [isOpen])

  const handleDownload = () => {
    if (!pdfUrl) return
    const link = document.createElement('a')
    link.href = pdfUrl
    link.download = 'ugovor-platforme.pdf'
    link.click()
  }

  return (
    <article className="panel platform-contract-panel">
      <div className="platform-contract-panel-head">
        <div>
          <h2 className="platform-contract-panel-title">Ugovor o korištenju platforme</h2>
          {acceptance ? (
            <p className="muted">
              Digitalno ovjeren · {formatTermsAcceptedAt(acceptance.acceptedAt)} · verzija{' '}
              {acceptance.termsVersion}
            </p>
          ) : (
            <p className="muted">Ugovor još nije prihvaćen.</p>
          )}
        </div>
        <div className="platform-contract-panel-actions">
          {isOpen && pdfUrl && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleDownload}>
              Preuzmi PDF
            </button>
          )}
          <button
            type="button"
            className={`btn btn-sm ${isOpen ? 'btn-ghost' : 'btn-primary'}`}
            onClick={() => onOpenChange?.(!isOpen)}
          >
            {isOpen ? 'Zatvori PDF' : 'Otvori PDF'}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="platform-ugovor-viewer platform-ugovor-viewer--embedded">
          {loading && <p className="muted platform-ugovor-viewer-status">Učitavanje PDF-a…</p>}
          {error && (
            <div className="platform-ugovor-viewer-status">
              <p className="form-error">{error}</p>
              {!user?.termsStatus?.accepted && (
                <p className="muted">
                  Prihvati ugovor pri prvom pristupu platformi — prozor se prikazuje automatski.
                </p>
              )}
            </div>
          )}
          {!loading && !error && pdfUrl && (
            <iframe
              title="Ugovor o korištenju platforme"
              src={pdfUrl}
              className="platform-ugovor-pdf platform-ugovor-pdf--embedded"
            />
          )}
        </div>
      )}
    </article>
  )
}
