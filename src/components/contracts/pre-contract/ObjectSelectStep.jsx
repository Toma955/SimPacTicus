import { formatStanLocation } from '../../../constants/objects'

export default function ObjectSelectStep({
  objects,
  objectPublicId,
  onSelect,
  onContinue,
  loading,
  error,
}) {
  const selected = objects.find((o) => o.id === objectPublicId)

  return (
    <div className="pre-contract-step">
      <header className="pre-contract-step-header">
        <h3>Odabir stana</h3>
        <p className="muted">
          Odaberi stan koji se priprema za izdavanje. Svi sljedeći koraci odnose se na taj objekt.
        </p>
      </header>

      {objects.length === 0 ? (
        <div className="page-alert page-alert--warning">
          Nema registriranih stanova. Prvo registriraj stan u sekciji Financije.
        </div>
      ) : (
        <ul className="pre-contract-object-list">
          {objects.map((obj) => (
            <li key={obj.id}>
              <button
                type="button"
                className={`pre-contract-object-option ${objectPublicId === obj.id ? 'pre-contract-object-option--active' : ''}`}
                onClick={() => onSelect(obj.id)}
              >
                <strong>{obj.name}</strong>
                <span className="muted">{formatStanLocation(obj)}</span>
                {obj.areaSqm && <span className="muted">{obj.areaSqm} m²</span>}
              </button>
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <div className="pre-contract-object-summary">
          <strong>Odabrano:</strong> {selected.name}
          <span className="muted">{formatStanLocation(selected)}</span>
        </div>
      )}

      {error && <p className="form-error">{error}</p>}

      <div className="pre-contract-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onContinue}
          disabled={loading || !objectPublicId}
        >
          {loading ? 'Učitavanje…' : 'Nastavi na stanje stana'}
        </button>
      </div>
    </div>
  )
}
