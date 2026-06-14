import {
  DEFAULT_ROOMMATE_AGREEMENT_TITLE,
} from '../../constants/roommateAgreement'

export default function RoommateAgreementForm({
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

  const updateParticipant = (index, field, value) => {
    onChange((prev) => ({
      ...prev,
      participants: prev.participants.map((participant, i) =>
        i === index ? { ...participant, [field]: value } : participant
      ),
    }))
  }

  const addRoommate = () => {
    onChange((prev) => ({
      ...prev,
      participants: [...prev.participants, { fullName: '', isHolder: false, sharePercent: '' }],
    }))
  }

  const removeParticipant = (index) => {
    onChange((prev) => ({
      ...prev,
      participants: prev.participants.filter((_, i) => i !== index),
    }))
  }

  return (
    <form onSubmit={onSubmit} className="family-agreement-form panel">
      <p className="roommate-agreement-badge">Cimerski ugovor</p>

      <label>
        Naziv ugovora
        <input
          type="text"
          value={form.title}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder={DEFAULT_ROOMMATE_AGREEMENT_TITLE}
          disabled={submitting}
        />
      </label>

      <label>
        Stan
        <input
          type="text"
          value={form.objectName}
          onChange={(e) => updateField('objectName', e.target.value)}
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
          Podjela troškova
          <input
            type="text"
            value={form.rentSplit}
            onChange={(e) => updateField('rentSplit', e.target.value)}
            placeholder="npr. 60/40"
            disabled={submitting}
          />
        </label>
      </div>

      <fieldset className="family-agreement-members">
        <legend>Cimeri</legend>
        {form.participants.map((participant, index) => (
          <div key={`participant-${index}`} className="family-agreement-member-row">
            <label>
              Ime i prezime
              <input
                type="text"
                value={participant.fullName}
                onChange={(e) => updateParticipant(index, 'fullName', e.target.value)}
                disabled={submitting || participant.isHolder}
              />
            </label>
            <label>
              Udio (%)
              <input
                type="number"
                min="0"
                max="100"
                value={participant.sharePercent}
                onChange={(e) => updateParticipant(index, 'sharePercent', e.target.value)}
                placeholder="Opcionalno"
                disabled={submitting}
              />
            </label>
            {!participant.isHolder && form.participants.filter((p) => !p.isHolder).length > 1 && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => removeParticipant(index)}
                disabled={submitting}
              >
                Ukloni
              </button>
            )}
            {participant.isHolder && (
              <span className="roommate-holder-tag">Nositelj</span>
            )}
          </div>
        ))}
        <button type="button" className="btn btn-ghost btn-sm" onClick={addRoommate} disabled={submitting}>
          + Dodaj cimera
        </button>
      </fieldset>

      <label>
        Pravila stanovanja
        <textarea
          rows={4}
          value={form.rulesSummary}
          onChange={(e) => updateField('rulesSummary', e.target.value)}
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
          {submitting ? 'Spremanje…' : 'Sklopi cimerski ugovor'}
        </button>
      </div>
    </form>
  )
}
