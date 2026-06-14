import {
  STAN_LOCATION_TYPE,
  VERIFICATION_STATUS_LABELS,
  formatAntennas,
  formatElevator,
  formatEquipmentList,
  formatHouseRules,
  formatMetersList,
  formatOutdoorSpaces,
  formatRenovation,
  formatRoomDetailsList,
  formatTechnicalInstallations,
  getHeatingTypeLabel,
  getStanLayoutTypeLabel,
  getStanLocationTypeLabel,
  getWindowTypeLabel,
  isRenovationQuestionRequired,
} from '../../constants/stanWizard'
import {
  formatFloor,
  formatStanLocation,
  getOrientationLabel,
  normalizeFloorKind,
} from '../../constants/objects'
import { formatFileSize } from '../../utils/stanFiles'

function DetailRow({ label, value }) {
  if (!value && value !== 0) return null
  return (
    <div className="stan-wizard-review-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

function DocumentLink({ doc, label }) {
  if (!doc?.name) return null
  const href = doc.storageUrl || null
  return (
    <DetailRow
      label={label}
      value={
        href ? (
          <a href={href} target="_blank" rel="noreferrer">
            {doc.name} ({formatFileSize(doc.size)})
          </a>
        ) : (
          `${doc.name} (${formatFileSize(doc.size)})`
        )
      }
    />
  )
}

function countRoomPhotos(roomDetails) {
  return (roomDetails || []).filter((r) => r.photo?.name).length
}

export default function StanDetailModal({ stan, onClose }) {
  if (!stan) return null

  const statusLabel = VERIFICATION_STATUS_LABELS[stan.verificationStatus] ?? 'Registriran'
  const houseRulesForm = {
    houseRulesType: stan.houseRules?.type,
    houseRulesDocument: stan.houseRules?.document,
  }

  return (
    <div className="stan-detail-overlay" role="presentation" onClick={onClose}>
      <div
        className="stan-detail-modal"
        role="dialog"
        aria-labelledby="stan-detail-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="stan-detail-header">
          <div>
            <p className="stan-wizard-kicker">Detalji stana</p>
            <h2 id="stan-detail-title">{stan.name}</h2>
            <p className="muted">{formatStanLocation(stan)}</p>
          </div>
          <div className="stan-detail-header-actions">
            <span className={`object-status object-status--${stan.verificationStatus || 'draft'}`}>
              {statusLabel}
            </span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
              Zatvori
            </button>
          </div>
        </header>

        <div className="stan-detail-body">
          <dl className="stan-wizard-review">
            <DetailRow label="ID objekta" value={stan.id} />
            <DetailRow label="Smještaj" value={getStanLocationTypeLabel(stan.locationType)} />
            <DetailRow
              label="Katastar"
              value={[
                stan.cadastralMunicipality && `K.O. ${stan.cadastralMunicipality}`,
                stan.cadastralParcel && `čest. ${stan.cadastralParcel}`,
                stan.landRegistryEntry && `ZK ${stan.landRegistryEntry}`,
                stan.cadastralSubEntry && `poduložak ${stan.cadastralSubEntry}`,
                stan.cadastralUnitNumber && `stan ${stan.cadastralUnitNumber}`,
              ]
                .filter(Boolean)
                .join(' · ')}
            />
            <DocumentLink doc={stan.ownershipDocument} label="Vlasnički list" />
            <DocumentLink doc={stan.floorPlanDocument} label="Nacrt stana" />
            <DetailRow label="Opis stana" value={getStanLayoutTypeLabel(stan.stanLayoutType)} />
            <DetailRow label="Kvadratura" value={stan.areaSqm ? `${stan.areaSqm} m²` : null} />
            <DetailRow
              label="Prostorije"
              value={
                stan.roomCount
                  ? `${stan.roomCount} prostorij${Number(stan.roomCount) === 1 ? 'a' : 'e'}`
                  : null
              }
            />
            <DetailRow label="Popis prostorija" value={formatRoomDetailsList(stan.roomDetails)} />
            <DetailRow
              label="Fotografije prostorija"
              value={
                countRoomPhotos(stan.roomDetails) > 0
                  ? `${countRoomPhotos(stan.roomDetails)} / ${stan.roomCount || stan.roomDetails?.length || 0}`
                  : null
              }
            />
            <DetailRow
              label="Pozicija"
              value={formatFloor(normalizeFloorKind(stan.floorKind), stan.floorNumber)}
            />
            <DetailRow label="Vanjski prostori" value={formatOutdoorSpaces(stan)} />
            <DetailRow label="Godina gradnje" value={stan.yearBuilt || null} />
            <DetailRow label="Orijentacija" value={getOrientationLabel(stan.orientation)} />
            {isRenovationQuestionRequired(stan.yearBuilt) && (
              <DetailRow label="Zadnja renovacija" value={formatRenovation(stan) || 'Nema zabilježene renovacije'} />
            )}
            <DetailRow label="Grijanje" value={getHeatingTypeLabel(stan.heatingType)} />
            <DetailRow label="Energetski razred" value={stan.energyClass || null} />
            <DetailRow label="Stolarija" value={getWindowTypeLabel(stan.windowType)} />
            <DetailRow label="Instalacije" value={formatTechnicalInstallations(stan)} />
            <DetailRow label="Lift" value={formatElevator(stan)} />
            <DetailRow label="Antene" value={formatAntennas(stan)} />
            <DetailRow label="Natpis na vratima" value={stan.doorSignLabel?.trim() || null} />
            <DetailRow label="Natpis nad interfonom" value={stan.intercomSignLabel?.trim() || null} />
            <DetailRow label="Spavaće sobe" value={stan.bedroomCount ?? null} />
            <DetailRow label="Mjerila" value={formatMetersList(stan.meters)} />
            <DetailRow label="Oprema" value={formatEquipmentList(stan.equipmentItems) || '—'} />
            {stan.locationType === STAN_LOCATION_TYPE.ZGRADA && (
              <DetailRow
                label="Zgrada"
                value={[
                  stan.building?.oib && `OIB ${stan.building.oib}`,
                  stan.building?.floors && `${stan.building.floors} katova`,
                  stan.building?.yearBuilt && `god. ${stan.building.yearBuilt}`,
                  stan.building?.manager,
                ]
                  .filter(Boolean)
                  .join(' · ') || '—'}
              />
            )}
            <DetailRow label="Kućni red" value={formatHouseRules(houseRulesForm)} />
            {stan.submittedAt && (
              <DetailRow
                label="Poslano"
                value={new Date(stan.submittedAt).toLocaleString('hr-HR')}
              />
            )}
            {stan.verifiedAt && (
              <DetailRow
                label="Verificirano"
                value={new Date(stan.verifiedAt).toLocaleString('hr-HR')}
              />
            )}
          </dl>
        </div>
      </div>
    </div>
  )
}
