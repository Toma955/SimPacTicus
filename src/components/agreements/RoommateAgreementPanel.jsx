import { useEffect, useState } from 'react'
import { ROLES } from '../../constants/roles'
import { isPreviewToken } from '../../constants/previewAuth'
import { getToken } from '../../api/client'
import {
  createRoommateAgreement,
  fetchRoommateAgreementPdfBlob,
  getMySporazumi,
} from '../../api/sporazum.api'
import {
  buildRoommateAgreementInitial,
  buildRoommateAgreementPayload,
  validateRoommateAgreementForm,
} from '../../constants/roommateAgreement'
import RoommateAgreementForm from './RoommateAgreementForm'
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

function RoommateAgreementCard({ agreement, onOpenPdf }) {
  return (
    <article className="contract-card contract-card--active sporazum-card">
      <header className="contract-card-header">
        <div>
          <p className="roommate-agreement-badge">Cimerski ugovor</p>
          <h3>{agreement.title}</h3>
          <p className="contract-address">{agreement.objectName}</p>
        </div>
        <span className="contract-status status--active">{agreement.statusLabel}</span>
      </header>

      <dl className="contract-meta">
        <div>
          <dt>Razdoblje</dt>
          <dd>
            {formatDate(agreement.startsAt)}
            {agreement.endsAt ? ` — ${formatDate(agreement.endsAt)}` : ' — traje'}
          </dd>
        </div>
        {agreement.rentSplit && (
          <div>
            <dt>Podjela troškova</dt>
            <dd>{agreement.rentSplit}</dd>
          </div>
        )}
        <div className="contract-meta--wide">
          <dt>Cimeri</dt>
          <dd>
            <ul className="cimeri-list">
              {agreement.participants.map((participant) => (
                <li key={`${participant.name}-${participant.role}`}>
                  {participant.name}
                  {participant.isHolder ? ' · nositelj sporazuma' : ' · cimer'}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        {agreement.rulesSummary && (
          <div className="contract-meta--wide">
            <dt>Pravila</dt>
            <dd>{agreement.rulesSummary}</dd>
          </div>
        )}
      </dl>

      <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpenPdf(agreement.id)}>
        Otvori PDF
      </button>
    </article>
  )
}

export default function RoommateAgreementPanel({
  role,
  hasMainContract,
  isContractHolder,
  activeContract,
  holderName,
}) {
  const [data, setData] = useState({ active: null, archived: [] })
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(buildRoommateAgreementInitial(activeContract, holderName))
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [pdfUrl, setPdfUrl] = useState(null)
  const [pdfLoading, setPdfLoading] = useState(false)
  const [pdfError, setPdfError] = useState('')
  const [openPdfId, setOpenPdfId] = useState(null)
  const [templateOpen, setTemplateOpen] = useState(false)

  const canCreate = role === ROLES.KORISNIK && hasMainContract && isContractHolder

  const load = () => {
    setLoading(true)
    getMySporazumi()
      .then(setData)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [hasMainContract])

  useEffect(() => {
    setForm(buildRoommateAgreementInitial(activeContract, holderName))
  }, [activeContract, holderName])

  useEffect(() => {
    if (!openPdfId) {
      setPdfUrl(null)
      return undefined
    }

    if (isPreviewToken(getToken())) {
      setPdfLoading(false)
      setPdfError('PDF pregled dostupan je nakon prijave stvarnim accountom.')
      return undefined
    }

    let objectUrl = null
    setPdfLoading(true)
    setPdfError('')

    fetchRoommateAgreementPdfBlob(openPdfId)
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
    const validationError = validateRoommateAgreementForm(form)
    if (validationError) {
      setError(validationError)
      return
    }

    setSubmitting(true)
    setError('')
    try {
      await createRoommateAgreement(buildRoommateAgreementPayload(form))
      setShowForm(false)
      setForm(buildRoommateAgreementInitial(activeContract, holderName))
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
    link.download = `cimerski-ugovor-${openPdfId}.pdf`
    link.click()
  }

  const templatePanel = (
    <ContractTemplatePanel
      embedded
      typeId={CONTRACT_TYPES.CIMERSKI}
      title="Predložak — cimerski ugovor"
      open={templateOpen}
      onOpenChange={setTemplateOpen}
    />
  )

  if (role !== ROLES.KORISNIK) {
    return (
      <>
        {templatePanel}
        <article className="panel sporazum-panel">
          <h2>Cimerski ugovori</h2>
          <p className="muted">
            Cimerske ugovore sklapa stanojmoprimac (nositelj najma) u tabu Sporazumi. Vlasnik i agent ovdje
            vide samo informaciju.
          </p>
        </article>
      </>
    )
  }

  if (!hasMainContract) {
    return (
      <>
        {templatePanel}
        <article className="panel sporazum-panel">
          <h2>Cimerski ugovori</h2>
          <p className="muted">
            Cimerski ugovor može se sklopiti tek kad postoji aktivan ugovor o najmu.
          </p>
        </article>
      </>
    )
  }

  if (!isContractHolder) {
    return (
      <>
        {templatePanel}
        <article className="panel sporazum-panel">
          <h2>Cimerski ugovori</h2>
          <p className="muted">
            Cimerski ugovor može sklopiti samo nositelj glavnog ugovora o najmu. Ako si cimer, traži od
            nositelja da ga kreira.
          </p>
        </article>
      </>
    )
  }

  return (
    <>
      {templatePanel}
      <article className="panel sporazum-panel">
      <div className="platform-contract-panel-head">
        <div>
          <h2 className="platform-contract-panel-title">Cimerski ugovori</h2>
          <p className="muted">
            Sporazum među cimerima — podjela troškova, kućni red i pravila zajedničkog stanovanja.
          </p>
        </div>
        {canCreate && !data.active && !showForm && (
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>
            Novi cimerski ugovor
          </button>
        )}
      </div>

      {loading && <p className="muted">Učitavanje sporazuma…</p>}

      {!loading && showForm && (
        <RoommateAgreementForm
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
        <div className="contracts-section">
          <h3 className="contracts-section-title">
            <span className="dot dot--green" />
            Tekući cimerski ugovor
          </h3>
          <RoommateAgreementCard agreement={data.active} onOpenPdf={setOpenPdfId} />
        </div>
      )}

      {!loading && !showForm && !data.active && (
        <div className="contracts-empty contracts-empty--compact">
          <p className="muted">
            Nema aktivnog cimerskog ugovora. Dodaj cimere i sklopi sporazum o zajedničkom stanovanju.
          </p>
        </div>
      )}

      {!loading && !showForm && data.archived.length > 0 && (
        <div className="contracts-section">
          <h3 className="contracts-section-title">
            <span className="dot dot--muted" />
            Arhivirani cimerski ugovori ({data.archived.length})
          </h3>
          <div className="contracts-archive-list">
            {data.archived.map((agreement) => (
              <RoommateAgreementCard
                key={agreement.id}
                agreement={agreement}
                onOpenPdf={setOpenPdfId}
              />
            ))}
          </div>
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
              title="Cimerski ugovor"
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
