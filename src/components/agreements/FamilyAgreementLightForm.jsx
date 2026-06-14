import {
  DEFAULT_FAMILY_AGREEMENT_TITLE,
  FAMILY_MEMBER_ROLE_OPTIONS,
} from '../../constants/familyAgreement'

export default function FamilyAgreementLightForm({
  form,
  error,
  submitting,
  onChange,
  onCancel,
  onSubmit,
}) {
  const updateField = (name, value) => {
    onChange((prev) => ({ ...prev, [name]: value }))
  }

  const updateMember = (index, field, value) => {
    onChange((prev) => ({
      ...prev,
      members: prev.members.map((member, i) =>
        i === index ? { ...member, [field]: value } : member
      ),
    }))
  }

  const addMember = () => {
    onChange((prev) => ({
      ...prev,
      members: [...prev.members, { fullName: '', role: 'clan_obitelji' }],
    }))
  }

  const removeMember = (index) => {
    onChange((prev) => ({
      ...prev,
      members: prev.members.filter((_, i) => i !== index),
    }))
  }

  return (
    <form onSubmit={onSubmit} className="family-agreement-form panel">
      <p className="family-agreement-badge">Light verzija</p>

      <label>
        Naziv ugovora
        <input
          type="text"
          value={form.title}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder={DEFAULT_FAMILY_AGREEMENT_TITLE}
          disabled={submitting}
        />
      </label>

      <label>
        Stan / adresa
        <input
          type="text"
          value={form.propertyLabel}
          onChange={(e) => updateField('propertyLabel', e.target.value)}
          required
          disabled={submitting}
        />
      </label>

      <div className="family-agreement-form-row">
        <label>
          Početak
          <input
            type="date"
            value={form.startsAt}
            onChange={(e) => updateField('startsAt', e.target.value)}
            required
            disabled={submitting}
          />
        </label>
        <label>
          Kraj (opcionalno)
          <input
            type="date"
            value={form.endsAt}
            onChange={(e) => updateField('endsAt', e.target.value)}
            disabled={submitting}
          />
        </label>
        <label>
          Mjesečni doprinos (EUR)
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.monthlyContribution}
            onChange={(e) => updateField('monthlyContribution', e.target.value)}
            placeholder="Opcionalno"
            disabled={submitting}
          />
        </label>
      </div>

      <fieldset className="family-agreement-members">
        <legend>Članovi obitelji</legend>
        {form.members.map((member, index) => (
          <div key={`member-${index}`} className="family-agreement-member-row">
            <label>
              Ime i prezime
              <input
                type="text"
                value={member.fullName}
                onChange={(e) => updateMember(index, 'fullName', e.target.value)}
                disabled={submitting}
              />
            </label>
            <label>
              Uloga
              <select
                value={member.role}
                onChange={(e) => updateMember(index, 'role', e.target.value)}
                disabled={submitting}
              >
                {FAMILY_MEMBER_ROLE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            {form.members.length > 2 && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => removeMember(index)}
                disabled={submitting}
              >
                Ukloni
              </button>
            )}
          </div>
        ))}
        <button type="button" className="btn btn-ghost btn-sm" onClick={addMember} disabled={submitting}>
          + Dodaj člana
        </button>
      </fieldset>

      <label>
        Kućni red
        <textarea
          rows={4}
          value={form.houseRules}
          onChange={(e) => updateField('houseRules', e.target.value)}
          disabled={submitting}
        />
      </label>

      <label>
        Napomena (opcionalno)
        <textarea
          rows={2}
          value={form.notes}
          onChange={(e) => updateField('notes', e.target.value)}
          disabled={submitting}
        />
      </label>

      {error && <p className="form-error">{error}</p>}

      <div className="family-agreement-form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
          Odustani
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Spremanje…' : 'Sklopi obiteljski ugovor'}
        </button>
      </div>
    </form>
  )
}
