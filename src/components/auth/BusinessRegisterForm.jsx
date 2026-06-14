import { LEGAL_ENTITY_GROUPS } from '../../constants/legalEntityTypes'

export default function BusinessRegisterForm({
  form,
  error,
  submitting,
  legalEntityGroups = LEGAL_ENTITY_GROUPS,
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
        Tip pravne osobe
        <select
          name="legalEntityType"
          value={form.legalEntityType}
          onChange={onChange}
          required
          disabled={submitting}
        >
          <option value="">Odaberi tip…</option>
          {legalEntityGroups.map((group) => (
            <optgroup key={group.id} label={group.label}>
              {group.types.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <label>
        Naziv poslovnog subjekta
        <input
          type="text"
          name="companyName"
          value={form.companyName}
          onChange={onChange}
          required
          autoComplete="organization"
          disabled={submitting}
        />
      </label>

      <label>
        OIB
        <input
          type="text"
          name="oib"
          value={form.oib}
          onChange={onChange}
          required
          inputMode="numeric"
          pattern="[0-9]{11}"
          maxLength={11}
          title="OIB mora imati 11 znamenki"
          autoComplete="off"
          disabled={submitting}
        />
      </label>

      <label>
        Odgovorna osoba
        <input
          type="text"
          name="contactPerson"
          value={form.contactPerson}
          onChange={onChange}
          required
          autoComplete="name"
          disabled={submitting}
        />
      </label>

      <label>
        Poslovni email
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

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
        {submitting ? 'Nastavak…' : 'Nastavi na uvjete korištenja'}
      </button>
    </form>
  )
}
