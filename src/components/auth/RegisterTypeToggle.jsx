import { REGISTRATION_TYPES } from '../../constants/register'

export default function RegisterTypeToggle({ value, onChange, disabled = false }) {
  return (
    <div className="register-type-toggle" role="tablist" aria-label="Vrsta registracije">
      <button
        type="button"
        role="tab"
        aria-selected={value === REGISTRATION_TYPES.PRIVATE}
        className={`register-type-tab ${value === REGISTRATION_TYPES.PRIVATE ? 'register-type-tab--active' : ''}`}
        onClick={() => onChange(REGISTRATION_TYPES.PRIVATE)}
        disabled={disabled}
      >
        Privatni korisnik
      </button>

      <span className="register-type-or" aria-hidden="true">
        ili
      </span>

      <button
        type="button"
        role="tab"
        aria-selected={value === REGISTRATION_TYPES.BUSINESS}
        className={`register-type-tab ${value === REGISTRATION_TYPES.BUSINESS ? 'register-type-tab--active' : ''}`}
        onClick={() => onChange(REGISTRATION_TYPES.BUSINESS)}
        disabled={disabled}
      >
        Poslovni korisnik
      </button>
    </div>
  )
}
