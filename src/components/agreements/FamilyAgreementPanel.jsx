import { useEffect, useState } from 'react'
import { ROLES } from '../../constants/roles'
import {
  createFamilyAgreement,
  fetchFamilyAgreementPdfBlob,
  getMyFamilyAgreements,
} from '../../api/familyAgreement.api'
import {
  buildFamilyAgreementPayload,
  FAMILY_AGREEMENT_INITIAL,
  validateFamilyAgreementForm,
} from '../../constants/familyAgreement'
import FamilyAgreementLightForm from './FamilyAgreementLightForm'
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

function FamilyAgreementCard({ agreement, onOpenPdf }) {
  return (
    <article className="contract-card contract-card--active family-agreement-card">
      <header className="contract-card-header">
        <div>
          <p className="family-agreement-badge">Light verzija</p>
          <h3>{agreement.title}</h3>
          <p className="contract-address">{agreement.propertyLabel}</p>
        </div>
        <span className="contract-status status--active">{agreement.statusLabel}</span>
      </header>

      <dl className="contract-meta">
        <div>
          <dt>Trajanje</dt>
          <dd>
            {formatDate(agreement.startsAt)}
            {agreement.endsAt ? ` — ${formatDate(agreement.endsAt)}` : ' — neodređeno'}
          </dd>
        </div>
        {agreement.monthlyContribution != null && (
          <div>
            <dt>Mjesečni doprinos</dt>
            <dd>{agreement.monthlyContribution.toFixed(2)} EUR</dd>
          </div>
        )}
        <div className="contract-meta--wide">
          <dt>Članovi</dt>
          <dd>
            <ul className="cimeri-list">
              {agreement.members.map((member) => (
                <li key={`${member.fullName}-${member.role}`}>
                  {member.fullName} · {member.roleLabel}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpenPdf(agreement.id)}>
        Otvori PDF
      </button>
    </article>
  )
}

export default function FamilyAgreementPanel({ role, canCreate = false }) {
  const [data, setData] = useState({ active: null, archived: [], drafts: [] })
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(FAMILY_AGREEMENT_INITIAL)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [pdfUrl, setPdfUrl] = useState(null)
  const [pdfLoading, setPdfLoading] = useState(false)
  const [pdfError, setPdfError] = useState('')
  const [openPdfId, setOpenPdfId] = useState(null)
  const [templateOpen, setTemplateOpen] = useState(false)

  const load = () => {
    setLoading(true)
    getMyFamilyAgreements()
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

    fetchFamilyAgreementPdfBlob(openPdfId)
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
    const validationError = validateFamilyAgreementForm(form)
    if (validationError) {
      setError(validationError)
      return
    }

    setSubmitting(true)
    setError('')
    try {
      await createFamilyAgreement(buildFamilyAgreementPayload(form))
      setShowForm(false)
      setForm(FAMILY_AGREEMENT_INITIAL)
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
    link.download = `obiteljski-ugovor-${openPdfId}.pdf`
    link.click()
  }

  if (role !== ROLES.IZNAJMLJIVAC) {
    return (
      <>
        <ContractTemplatePanel
          embedded
          typeId={CONTRACT_TYPES.OBITELJSKI_LIGHT}
          title="Predložak — obiteljski ugovor (light)"
          open={templateOpen}
          onOpenChange={setTemplateOpen}
        />
        <article className="panel family-agreement-panel">
          <h2>Obiteljski ugovor (light)</h2>
          <p className="muted">
            Light verzija obiteljskog ugovora dostupna je vlasniku stana. Ako si član obitelji, traži od
            domaćina da ga sklopi u Dokumenti → Ugovori.
          </p>
        </article>
      </>
    )
  }

  return (
    <>
      <ContractTemplatePanel
        embedded
        typeId={CONTRACT_TYPES.OBITELJSKI_LIGHT}
        title="Predložak — obiteljski ugovor (light)"
        open={templateOpen}
        onOpenChange={setTemplateOpen}
      />
      <article className="panel family-agreement-panel">
      <div className="platform-contract-panel-head">
        <div>
          <h2 className="platform-contract-panel-title">Obiteljski ugovor (light)</h2>
          <p className="muted">
            Pojednostavljena verzija ugovora za obiteljsko stanovanje — bez punog najamnog wizarda.
          </p>
        </div>
        {canCreate && !data.active && !showForm && (
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>
            Novi obiteljski ugovor
          </button>
        )}
      </div>

      {loading && <p className="muted">Učitavanje…</p>}

      {!loading && showForm && (
        <FamilyAgreementLightForm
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
        <FamilyAgreementCard agreement={data.active} onOpenPdf={setOpenPdfId} />
      )}

      {!loading && !showForm && !data.active && (
        <div className="contracts-empty contracts-empty--compact">
          <p className="muted">
            Nema aktivnog obiteljskog ugovora. Light verzija je namijenjena jednostavnom dogovoru unutar
            obitelji.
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
              title="Obiteljski ugovor"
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
