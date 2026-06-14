import { useEffect, useState } from 'react'
import { ROLES } from '../../constants/roles'
import {
  createPosudbaStana,
  fetchPosudbaStanaPdfBlob,
  getMyPosudbaStana,
} from '../../api/posudbaStana.api'
import {
  buildPosudbaStanaPayload,
  POSUDBA_STANA_INITIAL,
  validatePosudbaStanaForm,
} from '../../constants/posudbaStana'
import PosudbaStanaForm from './PosudbaStanaForm'
import ContractTemplatePanel from '../contracts/ContractTemplatePanel'
import { CONTRACT_TYPES } from '../../constants/contractTypes'

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('hr-HR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function PosudbaStanaCard({ agreement, onOpenPdf }) {
  return (
    <article className="contract-card contract-card--active posudba-stana-card">
      <header className="contract-card-header">
        <div>
          <p className="posudba-stana-badge">Besplatno korištenje</p>
          <h3>{agreement.title}</h3>
          <p className="contract-address">{agreement.propertyLabel}</p>
        </div>
        <span className="contract-status status--active">{agreement.statusLabel}</span>
      </header>

      <dl className="contract-meta">
        <div>
          <dt>Posudoprimac</dt>
          <dd>{agreement.borrowerFullName}</dd>
        </div>
        <div>
          <dt>Trajanje</dt>
          <dd>
            {formatDate(agreement.startsAt)}
            {agreement.endsAt ? ` — ${formatDate(agreement.endsAt)}` : ' — neodređeno'}
          </dd>
        </div>
        {agreement.purpose && (
          <div className="contract-meta--wide">
            <dt>Svrha</dt>
            <dd>{agreement.purpose}</dd>
          </div>
        )}
      </dl>

      <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpenPdf(agreement.id)}>
        Otvori PDF
      </button>
    </article>
  )
}

export default function PosudbaStanaPanel({ role, canCreate = false }) {
  const [data, setData] = useState({ active: null, archived: [], drafts: [] })
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(POSUDBA_STANA_INITIAL)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [pdfUrl, setPdfUrl] = useState(null)
  const [pdfLoading, setPdfLoading] = useState(false)
  const [pdfError, setPdfError] = useState('')
  const [openPdfId, setOpenPdfId] = useState(null)
  const [templateOpen, setTemplateOpen] = useState(false)

  const load = () => {
    setLoading(true)
    getMyPosudbaStana()
      .then(setData)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  useEffect(() => {
    if (!openPdfId) {
      setPdfUrl(null)
      return undefined
    }

    let objectUrl = null
    setPdfLoading(true)
    setPdfError('')

    fetchPosudbaStanaPdfBlob(openPdfId)
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob)
        setPdfUrl(objectUrl)
      })
      .catch((err) => setPdfError(err.message))
      .finally(() => setPdfLoading(false))

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [openPdfId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationError = validatePosudbaStanaForm(form)
    if (validationError) {
      setError(validationError)
      return
    }

    setSubmitting(true)
    setError('')
    try {
      await createPosudbaStana(buildPosudbaStanaPayload(form))
      setShowForm(false)
      setForm(POSUDBA_STANA_INITIAL)
      load()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDownloadPdf = () => {
    if (!pdfUrl || !openPdfId) return
    const link = document.createElement('a')
    link.href = pdfUrl
    link.download = `posudba-stana-${openPdfId}.pdf`
    link.click()
  }

  if (role !== ROLES.IZNAJMLJIVAC) {
    return (
      <>
        <ContractTemplatePanel
          embedded
          typeId={CONTRACT_TYPES.POSUDBA_STANA}
          title="Predložak — posudba stana"
          open={templateOpen}
          onOpenChange={setTemplateOpen}
        />
        <article className="panel posudba-stana-panel">
          <h2>Posudba stana</h2>
          <p className="muted">
            Ugovor o posudbi stana (besplatno korištenje) sklapa vlasnik u tabu Ugovori. Posudoprimac
            prima stan bez najamnine — nije ugovor o najmu.
          </p>
        </article>
      </>
    )
  }

  return (
    <>
      <ContractTemplatePanel
        embedded
        typeId={CONTRACT_TYPES.POSUDBA_STANA}
        title="Predložak — posudba stana"
        open={templateOpen}
        onOpenChange={setTemplateOpen}
      />
      <article className="panel posudba-stana-panel">
      <div className="platform-contract-panel-head">
        <div>
          <h2 className="platform-contract-panel-title">Posudba stana</h2>
          <p className="muted">
            Besplatno korištenje stana — bez najamnine. Posuditelj ustupa stan posudoprimcu uz
            dogovorene uvjete.
          </p>
        </div>
        {canCreate && !data.active && !showForm && (
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>
            Nova posudba stana
          </button>
        )}
      </div>

      {loading && <p className="muted">Učitavanje…</p>}

      {!loading && showForm && (
        <PosudbaStanaForm
          form={form}
          error={error}
          submitting={submitting}
          onChange={setForm}
          onCancel={() => {
            setShowForm(false)
            setError('')
          }}
          onSubmit={handleSubmit}
        />
      )}

      {!loading && !showForm && data.active && (
        <PosudbaStanaCard agreement={data.active} onOpenPdf={setOpenPdfId} />
      )}

      {!loading && !showForm && !data.active && (
        <div className="contracts-empty contracts-empty--compact">
          <p className="muted">
            Nema aktivne posudbe stana. Sklopi ugovor kad ustupaš stan na besplatno korištenje.
          </p>
        </div>
      )}

      {openPdfId && (
        <div className="platform-ugovor-viewer platform-ugovor-viewer--embedded">
          <div className="platform-contract-panel-actions family-agreement-pdf-actions">
            {pdfUrl && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleDownloadPdf}>
                Preuzmi PDF
              </button>
            )}
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpenPdfId(null)}>
              Zatvori PDF
            </button>
          </div>
          {pdfLoading && <p className="muted platform-ugovor-viewer-status">Učitavanje PDF-a…</p>}
          {pdfError && <p className="form-error platform-ugovor-viewer-status">{pdfError}</p>}
          {!pdfLoading && !pdfError && pdfUrl && (
            <iframe
              title="Posudba stana"
              src={pdfUrl}
              className="platform-ugovor-pdf platform-ugovor-pdf--embedded"
            />
          )}
        </div>
      )}
    </article>
    </>
  )
}
