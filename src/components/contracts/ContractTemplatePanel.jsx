import { useEffect, useState } from 'react'
import {
  fetchContractTemplatePdfBlob,
  getContractTemplate,
  previewContractTemplate,
} from '../../api/contractTemplates.api'
import ContractTemplateDocument from './ContractTemplateDocument'

export default function ContractTemplatePanel({
  typeId,
  title = 'Predložak ugovora',
  variant,
  variables = {},
  open = false,
  onOpenChange,
  embedded = false,
}) {
  const [template, setTemplate] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [viewMode, setViewMode] = useState('html')
  const [pdfUrl, setPdfUrl] = useState(null)
  const [pdfLoading, setPdfLoading] = useState(false)
  const [pdfError, setPdfError] = useState('')
  const variablesKey = JSON.stringify(variables)

  useEffect(() => {
    if (!open || !typeId) return undefined

    let active = true
    setLoading(true)
    setError('')

    const loadTemplate = Object.keys(variables).length
      ? previewContractTemplate(typeId, { variables, variant })
      : getContractTemplate(typeId, { variant })

    loadTemplate
      .then((data) => {
        if (active) setTemplate(data.template)
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [open, typeId, variant, variablesKey])

  useEffect(() => {
    if (!open || viewMode !== 'pdf' || !typeId) {
      setPdfUrl(null)
      return undefined
    }

    let objectUrl = null
    setPdfLoading(true)
    setPdfError('')

    fetchContractTemplatePdfBlob(typeId, { variables, variant })
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob)
        setPdfUrl(objectUrl)
      })
      .catch((err) => setPdfError(err.message))
      .finally(() => setPdfLoading(false))

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl)
      setPdfUrl(null)
    }
  }, [open, viewMode, typeId, variant, variablesKey])

  const handleDownload = () => {
    if (!pdfUrl) return
    const link = document.createElement('a')
    link.href = pdfUrl
    link.download = `${typeId}-predlozak.pdf`
    link.click()
  }

  return (
    <article className={embedded ? 'contract-template-panel contract-template-panel--embedded' : 'panel contract-template-panel'}>
      <div className="platform-contract-panel-head">
        <div>
          <h2 className="platform-contract-panel-title">{title}</h2>
          {template?.subtitle && <p className="muted">{template.subtitle}</p>}
        </div>
        <div className="platform-contract-panel-actions">
          {open && (
            <div className="contract-template-view-toggle" role="tablist" aria-label="Prikaz ugovora">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'html'}
                className={`btn btn-sm ${viewMode === 'html' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setViewMode('html')}
              >
                Tekst
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'pdf'}
                className={`btn btn-sm ${viewMode === 'pdf' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setViewMode('pdf')}
              >
                PDF
              </button>
            </div>
          )}
          {open && viewMode === 'pdf' && pdfUrl && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleDownload}>
              Preuzmi PDF
            </button>
          )}
          <button
            type="button"
            className={`btn btn-sm ${open ? 'btn-ghost' : 'btn-primary'}`}
            onClick={() => onOpenChange?.(!open)}
          >
            {open ? 'Zatvori predložak' : 'Pregled predloška'}
          </button>
        </div>
      </div>

      {open && (
        <div className="contract-template-viewer">
          {loading && <p className="muted platform-ugovor-viewer-status">Učitavanje predloška…</p>}
          {error && <p className="form-error platform-ugovor-viewer-status">{error}</p>}

          {!loading && !error && viewMode === 'html' && template && (
            <ContractTemplateDocument template={template} />
          )}

          {viewMode === 'pdf' && (
            <div className="platform-ugovor-viewer platform-ugovor-viewer--embedded">
              {pdfLoading && (
                <p className="muted platform-ugovor-viewer-status">Generiranje PDF-a…</p>
              )}
              {pdfError && <p className="form-error platform-ugovor-viewer-status">{pdfError}</p>}
              {!pdfLoading && !pdfError && pdfUrl && (
                <iframe
                  title={`PDF predloška ${typeId}`}
                  src={pdfUrl}
                  className="platform-ugovor-pdf platform-ugovor-pdf--embedded"
                />
              )}
            </div>
          )}
        </div>
      )}
    </article>
  )
}
