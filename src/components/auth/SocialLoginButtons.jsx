import { AUTH_PROVIDER_SOON_MSG, AUTH_PROVIDERS } from '../../constants/authProviders'

function ProviderIcon({ provider }) {
  if (provider.id === 'apple') {
    return (
      <span className="social-icon social-icon--apple" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M17.05 20.28c-.98.95-2.05 1.88-3.08 1.88-1.02 0-1.27-.66-2.38-.66-1.12 0-1.46.64-2.38.66-1.01.02-2.1-.87-3.08-1.88-1.66-1.62-2.92-4.12-2.95-6.52-.03-2.4 1.29-3.72 2.54-3.72 1.01 0 1.84.66 2.78.66.92 0 1.57-.66 2.76-.66 1.17 0 2.41.72 2.54 2.77-1.58.88-2.67 2.52-2.64 4.47.03 1.76.95 3.28 2.29 4.04zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.2 2.08-1.85 3.96-3.74 4.25z" />
        </svg>
      </span>
    )
  }

  if (provider.id === 'passkey') {
    return (
      <span className="social-icon" aria-hidden="true">
        🔑
      </span>
    )
  }

  return (
    <span className={`social-icon social-icon--${provider.id}`} aria-hidden="true">
      {provider.shortLabel}
    </span>
  )
}

export default function SocialLoginButtons({ mode = 'login' }) {
  const action = mode === 'register' ? 'Registracija' : 'Prijava'

  return (
    <div className="social-login">
      <p className="social-login-heading">Brzi {action.toLowerCase()}</p>
      <div className="social-login-grid">
        {AUTH_PROVIDERS.map((provider) => (
          <button
            key={provider.id}
            type="button"
            className={`btn btn-social btn-social--${provider.id}`}
            disabled
            title={`${AUTH_PROVIDER_SOON_MSG}: ${provider.label}`}
            aria-label={`${action} putem ${provider.label} — uskoro dostupno`}
          >
            <ProviderIcon provider={provider} />
            <span className="btn-social-label">{provider.label}</span>
            <span className="badge-soon">Uskoro</span>
          </button>
        ))}
      </div>
    </div>
  )
}
