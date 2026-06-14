import { useState } from 'react'
import {
  OBJECT_LIMITS,
  formatFloor,
  formatStanLocation,
  getOrientationLabel,
} from '../../constants/objects'
import {
  formatRenovation,
  getHeatingTypeLabel,
  getStanLocationTypeLabel,
  VERIFICATION_STATUS_LABELS,
} from '../../constants/stanWizard'
import { useLandlordObjects } from '../../context/LandlordObjectsContext'
import StanDetailModal from './StanDetailModal'
import StanWizard from './stan-wizard/StanWizard'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('hr-HR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function StanCard({ stan, onRemove, onOpen }) {
  const statusLabel = VERIFICATION_STATUS_LABELS[stan.verificationStatus] ?? 'Registriran'
  const hasDetails = stan.areaSqm || stan.roomCount

  return (
    <li className="object-card">
      <button type="button" className="object-card-main object-card-open" onClick={() => onOpen(stan)}>
        <div className="object-card-top">
          <h3>{stan.name}</h3>
          <span className={`object-status object-status--${stan.verificationStatus || 'draft'}`}>
            {statusLabel}
          </span>
        </div>
        <p className="object-address">{formatStanLocation(stan)}</p>

        {stan.locationType && (
          <p className="object-location-type muted">{getStanLocationTypeLabel(stan.locationType)}</p>
        )}

        {stan.cadastralMunicipality && (
          <p className="object-katastar muted">
            K.O. {stan.cadastralMunicipality} · čest. {stan.cadastralParcel} · ZK {stan.landRegistryEntry}
          </p>
        )}

        {stan.ownershipDocument?.name && (
          <p className="object-document">Vlasnički list: {stan.ownershipDocument.name}</p>
        )}

        {hasDetails && (
          <dl className="object-meta">
            {stan.areaSqm != null && (
              <div>
                <dt>Kvadratura</dt>
                <dd>{stan.areaSqm} m²</dd>
              </div>
            )}
            {stan.heatingType && (
              <div>
                <dt>Grijanje</dt>
                <dd>{getHeatingTypeLabel(stan.heatingType)}</dd>
              </div>
            )}
            {stan.floorKind && (
              <div>
                <dt>Kat</dt>
                <dd>{formatFloor(stan.floorKind, stan.floorNumber)}</dd>
              </div>
            )}
            {stan.roomCount != null && (
              <div>
                <dt>Prostorije</dt>
                <dd>
                  {stan.roomCount}
                  {stan.bedroomCount != null && ` (${stan.bedroomCount} spavaće)`}
                </dd>
              </div>
            )}
            {stan.orientation && (
              <div>
                <dt>Orijentacija</dt>
                <dd>{getOrientationLabel(stan.orientation)}</dd>
              </div>
            )}
            {stan.yearBuilt != null && (
              <div>
                <dt>Godina gradnje</dt>
                <dd>{stan.yearBuilt}</dd>
              </div>
            )}
            {formatRenovation(stan) && (
              <div>
                <dt>Zadnja renovacija</dt>
                <dd>{formatRenovation(stan)}</dd>
              </div>
            )}
          </dl>
        )}

        <p className="object-date muted">
          {stan.submittedAt
            ? `Poslano ${formatDate(stan.submittedAt)}`
            : `Dodano ${formatDate(stan.createdAt)}`}
        </p>
        <p className="object-card-hint muted">Klikni za sve detalje</p>
      </button>
      <button
        type="button"
        className="btn btn-ghost btn-sm object-remove"
        onClick={() => onRemove(stan.id)}
        aria-label={`Ukloni ${stan.name}`}
      >
        Ukloni
      </button>
    </li>
  )
}

export default function ObjectsPanel() {
  const {
    objects,
    objectCount,
    canAddMore,
    canCreateContract,
    loading,
    error,
    addObject,
    removeObject,
  } = useLandlordObjects()
  const [showWizard, setShowWizard] = useState(false)
  const [selectedStan, setSelectedStan] = useState(null)
  const [submitError, setSubmitError] = useState('')

  const handleAdd = async (payload) => {
    setSubmitError('')
    try {
      await addObject(payload)
      setShowWizard(false)
    } catch (err) {
      setSubmitError(err.message || 'Registracija stana nije uspjela.')
      throw err
    }
  }

  return (
    <section className="objects-panel">
      <header className="objects-panel-header">
        <div>
          <h2>Moji stanovi</h2>
          <p className="muted">
            Registracija stana u 9 sekcija — zatim verifikacija. Maksimalno {OBJECT_LIMITS.MAX}{' '}
            stanova.
          </p>
        </div>
        <div className="objects-panel-meta">
          <span className="objects-count">
            {objectCount} / {OBJECT_LIMITS.MAX}
          </span>
          {!showWizard && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowWizard(true)}
              disabled={!canAddMore || loading}
            >
              Dodaj stan
            </button>
          )}
        </div>
      </header>

      {loading && <p className="muted">Učitavanje stanova…</p>}
      {error && <p className="form-error">{error}</p>}
      {submitError && <p className="form-error">{submitError}</p>}

      {!canCreateContract && !loading && (
        <div className="page-alert page-alert--info objects-panel-alert">
          Za kreiranje ugovora potrebno je registrirati najmanje{' '}
          {OBJECT_LIMITS.MIN_FOR_CONTRACT} stan.
        </div>
      )}

      {canCreateContract && !canAddMore && (
        <div className="page-alert page-alert--info objects-panel-alert">
          Dosegnut je maksimum od {OBJECT_LIMITS.MAX} stanova.
        </div>
      )}

      {showWizard && (
        <StanWizard
          onSubmit={handleAdd}
          onCancel={() => {
            setShowWizard(false)
            setSubmitError('')
          }}
          disabled={!canAddMore}
        />
      )}

      {objects.length === 0 && !showWizard && !loading && (
        <div className="contracts-empty objects-empty">
          <p>Još nemaš registriranih stanova.</p>
        </div>
      )}

      {objects.length > 0 && (
        <ul className="objects-list">
          {objects.map((stan) => (
            <StanCard
              key={stan.id}
              stan={stan}
              onRemove={removeObject}
              onOpen={setSelectedStan}
            />
          ))}
        </ul>
      )}

      {selectedStan && (
        <StanDetailModal stan={selectedStan} onClose={() => setSelectedStan(null)} />
      )}
    </section>
  )
}
