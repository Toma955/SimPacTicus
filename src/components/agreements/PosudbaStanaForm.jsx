import { DEFAULT_POSUDBA_TITLE } from '../../constants/posudbaStana'

export default function PosudbaStanaForm({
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

  return (
    <form onSubmit={onSubmit} className="family-agreement-form panel">
      <p className="posudba-stana-badge">Besplatno korištenje</p>

      <label>
        Naziv ugovora
        <input
          type="text"
          value={form.title}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder={DEFAULT_POSUDBA_TITLE}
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
          Posudoprimac (ime i prezime)
          <input
            type="text"
            value={form.borrowerFullName}
            onChange={(e) => updateField('borrowerFullName', e.target.value)}
            required
            disabled={submitting}
          />
        </label>
        <label>
          Email posudoprimca
          <input
            type="email"
            value={form.borrowerEmail}
            onChange={(e) => updateField('borrowerEmail', e.target.value)}
            placeholder="Opcionalno"
            disabled={submitting}
          />
        </label>
      </div>

      <label>
        Svrha posudbe
        <input
          type="text"
          value={form.purpose}
          onChange={(e) => updateField('purpose', e.target.value)}
          placeholder="npr. privremeni boravak rodbine"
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
      </div>

      <label>
        Režije i troškovi
        <textarea
          rows={2}
          value={form.utilitiesNote}
          onChange={(e) => updateField('utilitiesNote', e.target.value)}
          disabled={submitting}
        />
      </label>

      <label>
        Uvjeti korištenja
        <textarea
          rows={4}
          value={form.conditions}
          onChange={(e) => updateField('conditions', e.target.value)}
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
          {submitting ? 'Spremanje…' : 'Sklopi ugovor o posudbi'}
        </button>
      </div>
    </form>
  )
}
