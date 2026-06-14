import { CONTRACT_CREATION_PILOT } from '../../constants/contractWizard'
import { formatAccessFee } from '../../constants/contractAccess'

const STATUS_CLASS = {
  active: 'status--active',
  pending: 'status--pending',
  draft: 'status--draft',
  archived: 'status--archived',
  terminated: 'status--archived',
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('hr-HR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function formatMoney(amount) {
  if (amount == null) return '—'
  return new Intl.NumberFormat('hr-HR', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount)
}

function ContractCard({ contract, variant = 'default' }) {
  const statusClass = STATUS_CLASS[contract.status] || ''

  return (
    <article className={`contract-card contract-card--${variant}`}>
      <header className="contract-card-header">
        <div>
          <h3>{contract.objectName}</h3>
          <p className="contract-address">{contract.objectAddress}</p>
        </div>
        <span className={`contract-status ${statusClass}`}>{contract.statusLabel}</span>
      </header>

      <dl className="contract-meta">
        <div>
          <dt>Razdoblje</dt>
          <dd>
            {formatDate(contract.startsAt)} — {formatDate(contract.endsAt)}
          </dd>
        </div>
        <div>
          <dt>Najamnina</dt>
          <dd>{formatMoney(contract.monthlyRent)} / mj.</dd>
        </div>
        <div>
          <dt>Jamčevina</dt>
          <dd>{formatMoney(contract.depositAmount)}</dd>
        </div>
        <div>
          <dt>Stanodavac</dt>
          <dd>{contract.landlordName}</dd>
        </div>
        {contract.participantRole && (
          <div>
            <dt>Tvoja uloga</dt>
            <dd>
              {contract.participantRole === 'stanojmoprimac'
                ? `Stanojmoprimac${contract.isHolder ? ' (nositelj ugovora)' : ''}`
                : 'Cimer'}
            </dd>
          </div>
        )}
      </dl>
    </article>
  )
}

export default function ContractsPanel({
  active,
  archived,
  loading,
  role,
  compact = false,
  canCreateContract = false,
  onCreateContract,
}) {
  const isTenant = role === 'korisnik'
  const isLandlord = role === 'iznajmljivac'

  if (loading) {
    return (
      <section className="contracts-panel">
        <p className="muted">Učitavanje ugovora...</p>
      </section>
    )
  }

  return (
    <section className="contracts-panel">
      {!compact && (
        <header className="contracts-panel-header">
          <h2>Ugovor o najmu</h2>
          <p className="muted">
            {isTenant
              ? 'Tekući ugovor i arhiva prethodnih.'
              : 'Aktivni i arhivirani ugovori koje si izdao.'}
          </p>
        </header>
      )}

      <div className="contracts-section">
        <h3 className="contracts-section-title">
          <span className="dot dot--blue" />
          Tekući ugovor
        </h3>
        {active ? (
          <ContractCard contract={active} variant="active" />
        ) : (
          <div className="contracts-empty">
            <p>
              {isTenant
                ? 'Nemaš aktivan ugovor. Dashboard je ograničen dok ne postoji tekući ugovor.'
                : 'Nemaš aktivan ugovor. Registriraj stan pa izdaj ugovor stanojmoprimcu.'}
            </p>
            {isLandlord && (
              <div className="contract-create-cta">
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!canCreateContract}
                  onClick={onCreateContract}
                >
                  {CONTRACT_CREATION_PILOT ? 'Započni pripremu ugovora' : 'Kreiraj ugovor'}
                </button>
                {CONTRACT_CREATION_PILOT && (
                  <p className="muted contract-create-hint">
                    Odabir stana → stanje i slike → jamstvo vlasnika → plaćanje ({formatAccessFee()}) →
                    ugovor.
                  </p>
                )}
                {!canCreateContract && !CONTRACT_CREATION_PILOT && (
                  <p className="muted contract-create-hint">
                    Potreban je najmanje 1 verificirani stan.
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="contracts-section">
        <h3 className="contracts-section-title">
          <span className="dot dot--muted" />
          Arhivirani ({archived.length})
        </h3>
        {archived.length > 0 ? (
          <div className="contracts-archive-list">
            {archived.map((contract) => (
              <ContractCard key={contract.id} contract={contract} variant="archived" />
            ))}
          </div>
        ) : (
          <div className="contracts-empty contracts-empty--compact">
            <p className="muted">Nema arhiviranih ugovora.</p>
          </div>
        )}
      </div>
    </section>
  )
}
