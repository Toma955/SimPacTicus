import {
  CONTRACT_ACCESS_FEE_EUR,
  CONTRACT_ACCESS_PAYMENT_PILOT,
  formatAccessFee,
  PAYMENT_PROVIDERS,
} from '../../../constants/contractAccess'

function ProviderIcon({ providerId }) {
  const labels = {
    google_pay: 'G',
    apple_pay: '',
    aircash: 'A',
    revolut: 'R',
  }
  const className = `pre-contract-pay-icon pre-contract-pay-icon--${providerId}`
  if (providerId === 'apple_pay') {
    return (
      <span className={className} aria-hidden>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
        </svg>
      </span>
    )
  }
  return <span className={className}>{labels[providerId] || '€'}</span>
}

export default function PaymentGateStep({
  session,
  onPay,
  loading,
  error,
  selectedProvider,
  onSelectProvider,
}) {
  return (
    <div className="pre-contract-step">
      <header className="pre-contract-step-header">
        <h3>Plaćanje pristupa ugovoru</h3>
        <p className="muted">
          Naknada od {formatAccessFee(CONTRACT_ACCESS_FEE_EUR)} otvara mehanizam sklapanja ugovora
          o najmu na platformi. Plaćanje je jednokratno po stanu i sesiji.
        </p>
      </header>

      <div className="pre-contract-fee-box">
        <span className="pre-contract-fee-label">Iznos</span>
        <strong className="pre-contract-fee-amount">{formatAccessFee(session?.paymentAmount)}</strong>
        <span className="muted">uključuje pristup wizardu, PDF-u i verifikaciji dokumenta</span>
      </div>

      {CONTRACT_ACCESS_PAYMENT_PILOT && (
        <div className="page-alert page-alert--info">
          Pilot mod — plaćanje je simulirano. U produkciji se koristi stvarna transakcija putem
          odabranog pružatelja.
        </div>
      )}

      <div className="pre-contract-pay-grid">
        {PAYMENT_PROVIDERS.map((provider) => (
          <button
            key={provider.id}
            type="button"
            className={`pre-contract-pay-option ${selectedProvider === provider.id ? 'pre-contract-pay-option--active' : ''}`}
            onClick={() => onSelectProvider(provider.id)}
            disabled={loading}
          >
            <ProviderIcon providerId={provider.id} />
            <span className="pre-contract-pay-label">{provider.label}</span>
            <span className="muted pre-contract-pay-desc">{provider.description}</span>
          </button>
        ))}
      </div>

      {session?.paymentReference && (
        <p className="muted">
          Referenca plaćanja: <code>{session.paymentReference}</code>
        </p>
      )}

      {error && <p className="form-error">{error}</p>}

      <div className="pre-contract-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onPay}
          disabled={loading || !selectedProvider}
        >
          {loading ? 'Obrada…' : `Plati ${formatAccessFee(session?.paymentAmount)}`}
        </button>
      </div>
    </div>
  )
}
