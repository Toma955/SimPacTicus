import {
  GENDER_AT_BIRTH_OPTIONS,
  PRIVATE_REGISTER_ROLES,
} from '../../constants/register'
import { ROLE_LABELS } from '../../constants/roles'

export default function PrivateRegisterForm({
  form,
  error,
  submitting,
  genderOptions = GENDER_AT_BIRTH_OPTIONS,
  privateRoles = PRIVATE_REGISTER_ROLES,
  roleLabels = ROLE_LABELS,
  onChange,
  onContinue,
}) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onContinue()
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <label>
        Ime i prezime
        <input
          type="text"
          name="fullName"
          value={form.fullName}
          onChange={onChange}
          required
          autoComplete="name"
          disabled={submitting}
        />
      </label>

      <label>
        Spol pri rođenju
        <select name="gender" value={form.gender} onChange={onChange} required disabled={submitting}>
          <option value="">Odaberi</option>
          {genderOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Datum rođenja
        <input
          type="date"
          name="dateOfBirth"
          value={form.dateOfBirth}
          onChange={onChange}
          required
          autoComplete="bday"
          disabled={submitting}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
          required
          autoComplete="email"
          disabled={submitting}
        />
      </label>

      <label>
        Lozinka
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={onChange}
          required
          minLength={6}
          autoComplete="new-password"
          disabled={submitting}
        />
      </label>

      <label>
        Registriram se kao
        <select name="role" value={form.role} onChange={onChange} disabled={submitting}>
          {privateRoles.map((role) => {
            const roleId = typeof role === 'string' ? role : role.id
            const roleLabel =
              typeof role === 'string'
                ? roleLabels[role] || role
                : role.label || roleLabels[role.id] || role.id

            return (
              <option key={roleId} value={roleId}>
                {roleLabel}
              </option>
            )
          })}
        </select>
      </label>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
        Nastavi na uvjete korištenja
      </button>
    </form>
  )
}
