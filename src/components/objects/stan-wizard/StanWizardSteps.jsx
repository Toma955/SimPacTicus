import {
  CROATIAN_COUNTIES,
  FLOOR_KIND,
  FLOOR_KIND_LABELS,
  STAN_ORIENTATIONS,
  formatFloor,
  formatStanLocation,
  getOrientationLabel,
  normalizeFloorKind,
} from '../../../constants/objects'
import {
  ENERGY_CLASSES,
  EQUIPMENT_CUSTOM_TYPE,
  EQUIPMENT_OPTIONS,
  ELEVATOR_TYPES,
  formatAntennas,
  formatElevator,
  formatEquipmentList,
  formatHouseRules,
  HOUSE_RULES_TYPE,
  HOUSE_RULES_TYPES,
  formatOutdoorSpaces,
  formatMetersList,
  formatTechnicalInstallations,
  getHeatingTypeLabel,
  getStanLocationTypeLabel,
  getStanSection7Meta,
  getWindowTypeLabel,
  HEATING_TYPES,
  METER_TYPES,
  canMeterBeShared,
  getMeterTypeLabel,
  OWNERSHIP_TYPES,
  ROOM_TYPE,
  ROOM_TYPE_GROUPS,
  formatRoomDetailsList,
  countRoomPhotos,
  STAN_LOCATION_TYPES,
  STAN_LOCATION_TYPE,
  STAN_SECTIONS,
  STAN_LAYOUT_TYPES,
  WINDOW_TYPES,
  getStanLayoutTypeLabel,
  isRenovationQuestionRequired,
} from '../../../constants/stanWizard'
import { hasMeterIcon } from '../../../constants/meterIcons'
import MeterIcon from '../../meters/MeterIcon'
import OwnershipDocumentUpload from './OwnershipDocumentUpload'
import StanFileUpload from './StanFileUpload'
import StanSection from './StanSection'
import { STAN_DOCUMENT, STAN_IMAGE, STAN_PDF } from '../../../utils/stanFiles'

function Field({ label, children, span2 = false }) {
  return (
    <label className={span2 ? 'stan-wizard-field stan-wizard-field--span2' : 'stan-wizard-field'}>
      {label}
      {children}
    </label>
  )
}

function FieldGroup({ legend, children }) {
  return (
    <fieldset className="stan-field-group">
      <legend>{legend}</legend>
      {children}
    </fieldset>
  )
}

export function Step1Identifikacija({
  form,
  onChange,
  disabled,
  onOwnershipDocumentSelect,
  onOwnershipDocumentRemove,
  onFloorPlanSelect,
  onFloorPlanRemove,
  ownershipUploadError,
  floorPlanUploadError,
}) {
  return (
    <StanSection section={STAN_SECTIONS[0]}>
      <div className="stan-wizard-callout stan-wizard-callout--katastar">
        <strong>Katastar i vlasništvo</strong> su obavezni za verifikaciju stana. Bez točnih podataka i
        vlasničkog lista stan se ne može poslati na provjeru.
      </div>

      <FieldGroup legend="Smještaj stana">
        <p className="muted stan-wizard-hint">
          Odredi je li stan u zgradi ili u kući — utječe na sekciju 7 (Zgrada ili Kuća).
        </p>
        <div className="stan-location-type-options">
          {STAN_LOCATION_TYPES.map((type) => (
            <label
              key={type.id}
              className={`stan-location-type-option ${form.locationType === type.id ? 'stan-location-type-option--active' : ''}`}
            >
              <input
                type="radio"
                name="locationType"
                value={type.id}
                checked={form.locationType === type.id}
                onChange={onChange}
                disabled={disabled}
              />
              <span className="stan-location-type-label">{type.label}</span>
              <span className="muted stan-location-type-desc">{type.description}</span>
            </label>
          ))}
        </div>
      </FieldGroup>

      <FieldGroup legend="Katastar">
        <p className="muted stan-wizard-hint">
          Podaci moraju odgovarati katastarskom izvatku i zemljišnoj knjizi.
        </p>
        <div className="stan-wizard-grid">
          <Field label="Katastarska općina *">
            <input
              name="cadastralMunicipality"
              value={form.cadastralMunicipality}
              onChange={onChange}
              disabled={disabled}
              placeholder="npr. CENTAR"
            />
          </Field>
          <Field label="Broj katastarske čestice *">
            <input
              name="cadastralParcel"
              value={form.cadastralParcel}
              onChange={onChange}
              disabled={disabled}
              placeholder="npr. 1234/5"
            />
          </Field>
          <Field label="Broj ZK uloška *">
            <input
              name="landRegistryEntry"
              value={form.landRegistryEntry}
              onChange={onChange}
              disabled={disabled}
              placeholder="npr. 4567"
            />
          </Field>
          <Field label="Poduložak (opcionalno)">
            <input
              name="cadastralSubEntry"
              value={form.cadastralSubEntry}
              onChange={onChange}
              disabled={disabled}
              placeholder="Ako postoji u ZK"
            />
          </Field>
          <Field label="Eskizni broj stana (opcionalno)" span2>
            <input
              name="cadastralUnitNumber"
              value={form.cadastralUnitNumber}
              onChange={onChange}
              disabled={disabled}
              placeholder="npr. stan broj 12 u zgradi"
            />
          </Field>
        </div>
      </FieldGroup>

      <FieldGroup legend="Vlasništvo">
        <div className="stan-wizard-grid">
          <Field label="Vrsta dokumenta">
            <select name="ownershipType" value={form.ownershipType} onChange={onChange} disabled={disabled}>
              {OWNERSHIP_TYPES.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </Field>
          <Field label="Napomena (opcionalno)">
            <input
              name="ownershipNote"
              value={form.ownershipNote}
              onChange={onChange}
              disabled={disabled}
              placeholder="npr. suvlasništvo, etažno vlasništvo"
            />
          </Field>
        </div>

        <OwnershipDocumentUpload
          document={form.ownershipDocument}
          onSelect={onOwnershipDocumentSelect}
          onRemove={onOwnershipDocumentRemove}
          disabled={disabled}
          error={ownershipUploadError}
        />
      </FieldGroup>

      <FieldGroup legend="Nacrt stana">
        <StanFileUpload
          inputId="floor-plan-upload"
          title="Upload nacrta stana"
          description="Opcionalno. Tlocrt ili skica rasporeda — PDF, JPG ili PNG, max 10 MB."
          accept={STAN_DOCUMENT.ACCEPT}
          formatLabels={STAN_DOCUMENT.LABELS}
          document={form.floorPlanDocument}
          onSelect={onFloorPlanSelect}
          onRemove={onFloorPlanRemove}
          disabled={disabled}
          error={floorPlanUploadError}
          optional
          cta="Odaberi nacrt stana"
        />
      </FieldGroup>

      <FieldGroup legend="Adresa stana">
        <div className="stan-wizard-grid">
          <Field label="Adresa *" span2>
            <input name="address" value={form.address} onChange={onChange} disabled={disabled} placeholder="Ulica i kućni broj" />
          </Field>
          <Field label="Grad *">
            <input name="city" value={form.city} onChange={onChange} disabled={disabled} placeholder="npr. Zagreb" />
          </Field>
          <Field label="Država *">
            <input name="country" value={form.country} onChange={onChange} disabled={disabled} />
          </Field>
          <Field label="Županija *" span2>
            <select name="county" value={form.county} onChange={onChange} disabled={disabled}>
              <option value="">Odaberi županiju</option>
              {CROATIAN_COUNTIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </Field>
        </div>
      </FieldGroup>
    </StanSection>
  )
}

export function Step2Fizicke({ form, onChange, onFloorNumberBlur, disabled }) {
  const showRenovation = isRenovationQuestionRequired(form.yearBuilt)
  const floorKind = normalizeFloorKind(form.floorKind)

  return (
    <StanSection section={STAN_SECTIONS[1]}>
      <FieldGroup legend="Kvadratura i prostorije">
        <div className="stan-wizard-grid">
          <Field label="Opis stana *" span2>
            <select name="stanLayoutType" value={form.stanLayoutType} onChange={onChange} disabled={disabled}>
              <option value="">Odaberi opis stana</option>
              {STAN_LAYOUT_TYPES.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </Field>
          <Field label="Površina (m²) *">
            <input type="number" name="areaSqm" value={form.areaSqm} onChange={onChange} min="1" step="0.1" disabled={disabled} />
          </Field>
          <Field label="Broj prostorija *">
            <input type="number" name="roomCount" value={form.roomCount} onChange={onChange} min="1" disabled={disabled} placeholder="npr. 4" />
          </Field>
        </div>
      </FieldGroup>
      <FieldGroup legend="Pozicija stana">
        <div className="stan-wizard-grid">
          <Field label="Smještaj *" span2>
            <select name="floorKind" value={normalizeFloorKind(form.floorKind)} onChange={onChange} disabled={disabled}>
              {Object.entries(FLOOR_KIND_LABELS).map(([id, label]) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
          </Field>
          {floorKind === FLOOR_KIND.RAZINA_ZEMLJE && (
            <Field label="Razina">
              <input type="text" value="0" readOnly disabled className="stan-wizard-readonly" />
            </Field>
          )}
          {floorKind === FLOOR_KIND.ISPOD_ZEMLJE && (
            <Field label="Kat ispod zemlje *">
              <input
                type="number"
                name="floorNumber"
                value={form.floorNumber}
                onChange={onChange}
                max="-1"
                step="1"
                disabled={disabled}
                placeholder="npr. -1"
              />
            </Field>
          )}
          {floorKind === FLOOR_KIND.MEDUKAT && (
            <Field label="Međukat *">
              <input
                type="number"
                name="floorNumber"
                value={form.floorNumber}
                onChange={onChange}
                onBlur={onFloorNumberBlur}
                min="0.5"
                step="0.5"
                disabled={disabled}
                placeholder="npr. 0.5"
              />
            </Field>
          )}
          {floorKind === FLOOR_KIND.KAT && (
            <Field label="Broj kata *">
              <input
                type="number"
                name="floorNumber"
                value={form.floorNumber}
                onChange={onChange}
                min="1"
                step="1"
                max="99"
                disabled={disabled}
                placeholder="npr. 3"
              />
            </Field>
          )}
          {floorKind === FLOOR_KIND.POTKROVLJE && (
            <Field label="Kat potkrovlja *">
              <input
                type="number"
                name="floorNumber"
                value={form.floorNumber}
                onChange={onChange}
                min="1"
                step="1"
                max="99"
                disabled={disabled}
                placeholder="npr. 5"
              />
            </Field>
          )}
        </div>
      </FieldGroup>
      <FieldGroup legend="Vanjski prostori">
        <div className="stan-wizard-grid">
          <Field label="Broj balkona (opcionalno)">
            <input type="number" name="balconyCount" value={form.balconyCount} onChange={onChange} min="0" disabled={disabled} placeholder="0" />
          </Field>
          <Field label="Broj terasa (opcionalno)">
            <input type="number" name="terraceCount" value={form.terraceCount} onChange={onChange} min="0" disabled={disabled} placeholder="0" />
          </Field>
        </div>
      </FieldGroup>
      <FieldGroup legend="Dodatni prostori (opcionalno)">
        <div className="stan-wizard-checks">
          <label className="stan-wizard-check">
            <input type="checkbox" name="hasCourtyard" checked={form.hasCourtyard} onChange={onChange} disabled={disabled} />
            Dvorište
          </label>
          <label className="stan-wizard-check">
            <input type="checkbox" name="hasParkingOrGarage" checked={form.hasParkingOrGarage} onChange={onChange} disabled={disabled} />
            Parking / garaža
          </label>
          <label className="stan-wizard-check">
            <input type="checkbox" name="hasStorage" checked={form.hasStorage} onChange={onChange} disabled={disabled} />
            Spremište
          </label>
          <label className="stan-wizard-check">
            <input type="checkbox" name="hasExternalRoom" checked={form.hasExternalRoom} onChange={onChange} disabled={disabled} />
            Odvojena prostorija izvan stana
          </label>
        </div>
        <p className="muted stan-wizard-hint">
          Odvojena prostorija — npr. spremište, garaža ili soba u zgradi koja nije dio stambene površine.
        </p>
      </FieldGroup>
      <FieldGroup legend="Orijentacija">
        <Field label="Orijentacija stana *" span2>
          <select name="orientation" value={form.orientation} onChange={onChange} disabled={disabled}>
            {STAN_ORIENTATIONS.map((o) => (
              <option key={o.id} value={o.id}>{o.label} — {o.hint}</option>
            ))}
          </select>
        </Field>
      </FieldGroup>
      <FieldGroup legend={showRenovation ? 'Gradnja i renovacija' : 'Gradnja'}>
        <Field label="Godina gradnje *">
          <input
            type="number"
            name="yearBuilt"
            value={form.yearBuilt}
            onChange={onChange}
            min="1800"
            max={new Date().getFullYear()}
            disabled={disabled}
            placeholder="npr. 1985"
          />
        </Field>
        {!showRenovation && form.yearBuilt && (
          <p className="muted stan-wizard-hint">
            Stan je mlađi od 6 godina — pitanja o zadnjoj obnovi nisu potrebna.
          </p>
        )}
        {showRenovation && (
          <>
        <label className="stan-wizard-check stan-wizard-check--block">
          <input
            type="checkbox"
            name="hasMajorRenovation"
            checked={form.hasMajorRenovation}
            onChange={onChange}
            disabled={disabled}
          />
          Provedena je zadnja renovacija stana
        </label>
        {form.hasMajorRenovation && (
          <div className="stan-wizard-renovation-box">
            <div className="stan-wizard-grid">
              <Field label="Godina zadnje renovacije *">
                <input
                  type="number"
                  name="lastRenovationYear"
                  value={form.lastRenovationYear}
                  onChange={onChange}
                  min={form.yearBuilt || '1800'}
                  max={new Date().getFullYear()}
                  disabled={disabled}
                  placeholder="npr. 2020"
                />
              </Field>
            </div>
            <label className="stan-wizard-check stan-wizard-check--block">
              <input
                type="checkbox"
                name="renovationOver50Percent"
                checked={form.renovationOver50Percent}
                onChange={onChange}
                disabled={disabled}
              />
              Renovacija je obuhvatila više od 50% stana *
            </label>
            <p className="muted stan-wizard-hint">
              Potrebno za stanove s opsežnijom obnovom — kupaona, instalacije, podovi, struja i sl.
            </p>
          </div>
        )}
          </>
        )}
      </FieldGroup>
    </StanSection>
  )
}

export function Step3Tehnicki({ form, onChange, disabled }) {
  return (
    <StanSection section={STAN_SECTIONS[2]}>
    <FieldGroup legend="Tehnički podaci">
      <div className="stan-wizard-grid">
        <Field label="Grijanje">
          <select name="heatingType" value={form.heatingType} onChange={onChange} disabled={disabled}>
            {HEATING_TYPES.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
        </Field>
        <Field label="Energetski razred">
          <select name="energyClass" value={form.energyClass} onChange={onChange} disabled={disabled}>
            {ENERGY_CLASSES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Stolarija">
          <select name="windowType" value={form.windowType} onChange={onChange} disabled={disabled}>
            {WINDOW_TYPES.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
        </Field>
        <Field label="Instalacije">
          <div className="stan-wizard-checks">
            <label className="stan-wizard-check">
              <input type="checkbox" name="hasInternetInstallation" checked={form.hasInternetInstallation} onChange={onChange} disabled={disabled} />
              Priključak interneta
            </label>
            <label className="stan-wizard-check">
              <input type="checkbox" name="hasAirConditioning" checked={form.hasAirConditioning} onChange={onChange} disabled={disabled} />
              Klima uređaj
            </label>
            <label className="stan-wizard-check">
              <input type="checkbox" name="hasRadioAntenna" checked={form.hasRadioAntenna} onChange={onChange} disabled={disabled} />
              Radio antena
            </label>
            <label className="stan-wizard-check">
              <input type="checkbox" name="hasSatelliteAntenna" checked={form.hasSatelliteAntenna} onChange={onChange} disabled={disabled} />
              Satelitska antena
            </label>
          </div>
        </Field>
      </div>
    </FieldGroup>
    <FieldGroup legend="Lift">
      <label className="stan-wizard-check stan-wizard-check--block">
        <input type="checkbox" name="hasElevator" checked={form.hasElevator} onChange={onChange} disabled={disabled} />
        U zgradi postoji lift
      </label>
      {form.hasElevator && (
        <Field label="Vrsta lifta *" span2>
          <select name="elevatorType" value={form.elevatorType} onChange={onChange} disabled={disabled}>
            {ELEVATOR_TYPES.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
        </Field>
      )}
    </FieldGroup>
    <FieldGroup legend="Natpisi">
      <p className="muted stan-wizard-hint">
        Kako je stan označen na ulazu — korisno za identifikaciju u zgradi i kod dostave.
      </p>
      <div className="stan-wizard-grid">
        <Field label="Natpis na vratima (opcionalno)">
          <input
            name="doorSignLabel"
            value={form.doorSignLabel}
            onChange={onChange}
            disabled={disabled}
            placeholder="npr. Marković, stan 12"
          />
        </Field>
        <Field label="Natpis nad interfonom (opcionalno)">
          <input
            name="intercomSignLabel"
            value={form.intercomSignLabel}
            onChange={onChange}
            disabled={disabled}
            placeholder="npr. Marković — 3. kat"
          />
        </Field>
      </div>
    </FieldGroup>
    </StanSection>
  )
}

export function Step4Mjerila({ form, onChange, onMeterChange, onAddMeter, onRemoveMeter, disabled }) {
  return (
    <StanSection section={STAN_SECTIONS[3]}>
    <FieldGroup legend="Mjerila">
      <p className="muted stan-wizard-hint">
        Unesi brojila koja postoje u stanu. Za <strong>struju</strong> i <strong>vodu</strong> možeš
        označiti zajedničko mjerilo ako brojilo služi više stanova u zgradi. Tijekom ugovora mogu se
        dodati ili zamijeniti.
      </p>
      <ul className="stan-wizard-meters">
        {form.meters.map((meter, index) => (
          <li key={index} className="stan-wizard-meter-row">
            <div className="stan-wizard-meter-row-inner">
              {hasMeterIcon(meter.type) ? (
                <MeterIcon type={meter.type} className="stan-wizard-meter-icon" size={36} />
              ) : (
                <span className="stan-wizard-meter-icon stan-wizard-meter-icon--placeholder" aria-hidden="true" />
              )}
              <div className="stan-wizard-meter-fields">
                <Field label="Vrsta">
                  <select
                    value={meter.type}
                    onChange={(e) => onMeterChange(index, 'type', e.target.value)}
                    disabled={disabled}
                  >
                    {METER_TYPES.map((t) => (
                      <option key={t.id} value={t.id}>{t.label}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Serijski broj">
                  <input
                    value={meter.serial}
                    onChange={(e) => onMeterChange(index, 'serial', e.target.value)}
                    disabled={disabled}
                    placeholder="npr. HEP-88421"
                  />
                </Field>
                <Field label="Lokacija (opcionalno)">
                  <input
                    value={meter.location}
                    onChange={(e) => onMeterChange(index, 'location', e.target.value)}
                    disabled={disabled}
                    placeholder="npr. Hodnik"
                  />
                </Field>
                {canMeterBeShared(meter.type) && (
                  <div className="stan-wizard-meter-shared">
                    <label className="stan-wizard-check">
                      <input
                        type="checkbox"
                        checked={!!meter.isShared}
                        onChange={(e) => onMeterChange(index, 'isShared', e.target.checked)}
                        disabled={disabled}
                      />
                      Zajedničko mjerilo
                    </label>
                  </div>
                )}
                {form.meters.length > 1 && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => onRemoveMeter(index)} disabled={disabled}>
                    Ukloni
                  </button>
                )}
              </div>
            </div>
            <p className="sr-only">{getMeterTypeLabel(meter.type)}</p>
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn-outline btn-sm" onClick={onAddMeter} disabled={disabled || form.meters.length >= 8}>
        + Dodaj mjerilo
      </button>
    </FieldGroup>
    </StanSection>
  )
}

export function Step5Prostorije({
  form,
  onChange,
  onRoomChange,
  onRoomPhotoSelect,
  onRoomPhotoRemove,
  roomPhotoErrors,
  disabled,
}) {
  const roomCount = Number(form.roomCount)

  return (
    <StanSection section={STAN_SECTIONS[4]}>
      {!roomCount || roomCount < 1 ? (
        <div className="page-alert page-alert--info">
          Prvo unesi <strong>broj prostorija</strong> u sekciji Fizičke karakteristike.
        </div>
      ) : (
        <FieldGroup legend={`Prostorije (${roomCount})`}>
          <p className="muted stan-wizard-hint">
            Popuni točno {roomCount} prostorij{roomCount === 1 ? 'u' : 'e'} i po mogućnosti dodaj fotografiju svake.
          </p>
          <ul className="stan-wizard-rooms">
            {form.roomDetails.map((room, index) => (
              <li key={index} className="stan-wizard-room-row">
                <Field label={`Prostorija ${index + 1} — vrsta *`}>
                  <select
                    value={room.type}
                    onChange={(e) => onRoomChange(index, 'type', e.target.value)}
                    disabled={disabled}
                  >
                    <option value="">Odaberi vrstu prostorije</option>
                    {ROOM_TYPE_GROUPS.map((group) => (
                      <optgroup key={group.id} label={group.label}>
                        {group.types.map((t) => (
                          <option key={t.id} value={t.id}>{t.label}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </Field>
                {room.type === ROOM_TYPE.DRUGO ? (
                  <Field label="Naziv prostorije *">
                    <input
                      value={room.note}
                      onChange={(e) => onRoomChange(index, 'note', e.target.value)}
                      disabled={disabled}
                      placeholder="npr. Knjižnica, Teretana, Glazbena soba…"
                    />
                  </Field>
                ) : (
                  <Field label="Napomena (opcionalno)">
                    <input
                      value={room.note}
                      onChange={(e) => onRoomChange(index, 'note', e.target.value)}
                      disabled={disabled}
                      placeholder="npr. povezana s kuhinjom, u potkrovlju…"
                    />
                  </Field>
                )}
                <div className="stan-wizard-room-photo">
                  <StanFileUpload
                    inputId={`room-photo-${index}`}
                    title={`Fotografija prostorije ${index + 1}`}
                    description="JPG ili PNG — max 10 MB."
                    accept={STAN_IMAGE.ACCEPT}
                    formatLabels={STAN_IMAGE.LABELS}
                    document={room.photo}
                    onSelect={(file) => onRoomPhotoSelect(index, file)}
                    onRemove={() => onRoomPhotoRemove(index)}
                    disabled={disabled}
                    error={roomPhotoErrors?.[index]}
                    optional
                    compact
                    cta="Dodaj fotografiju"
                  />
                </div>
              </li>
            ))}
          </ul>
        </FieldGroup>
      )}
      <FieldGroup legend="Spavaće sobe">
        <div className="stan-wizard-grid">
          <Field label="Broj spavaćih soba">
            <input type="number" name="bedroomCount" value={form.bedroomCount} onChange={onChange} min="0" max={roomCount || undefined} disabled={disabled || !roomCount} />
          </Field>
          <Field label="Opis prostorija (opcionalno)" span2>
            <textarea name="roomsDescription" value={form.roomsDescription} onChange={onChange} rows={3} disabled={disabled} placeholder="npr. Dnevna povezana s kuhinjom, hodnik s ugradbenim ormarima…" />
          </Field>
        </div>
      </FieldGroup>
    </StanSection>
  )
}

export function Step6Oprema({
  form,
  onAddEquipment,
  onRemoveEquipment,
  onEquipmentChange,
  onEquipmentWarrantySelect,
  onEquipmentWarrantyRemove,
  equipmentWarrantyErrors,
  disabled,
}) {
  return (
    <StanSection section={STAN_SECTIONS[5]}>
    <FieldGroup legend="Oprema / uređaji">
      <p className="muted stan-wizard-hint">
        Dodaj relevantnu opremu i uređaje koji ostaju u stanu. Za svaku stavku možeš označiti
        garanciju i priložiti dokumentaciju.
      </p>
      {form.equipmentItems.length === 0 ? (
        <p className="muted stan-wizard-hint">Još nema dodane opreme — klikni gumb ispod.</p>
      ) : (
        <ul className="stan-wizard-equipment-list">
          {form.equipmentItems.map((item, index) => (
            <li key={item.id} className="stan-wizard-equipment-row">
              <Field label={`Uređaj ${index + 1} *`}>
                <select
                  value={item.type}
                  onChange={(e) => onEquipmentChange(index, 'type', e.target.value)}
                  disabled={disabled}
                >
                  <option value="">Odaberi opremu / uređaj</option>
                  {EQUIPMENT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                  ))}
                  <option value={EQUIPMENT_CUSTOM_TYPE}>Drugo (ručni unos)</option>
                </select>
              </Field>
              {item.type === EQUIPMENT_CUSTOM_TYPE && (
                <Field label="Naziv uređaja *">
                  <input
                    value={item.customName}
                    onChange={(e) => onEquipmentChange(index, 'customName', e.target.value)}
                    disabled={disabled}
                    placeholder="npr. Robotski usisavač, Vinoteka…"
                  />
                </Field>
              )}
              <div className="stan-wizard-equipment-warranty">
                <label className="stan-wizard-check stan-wizard-check--block">
                  <input
                    type="checkbox"
                    checked={item.hasWarranty}
                    onChange={(e) => onEquipmentChange(index, 'hasWarranty', e.target.checked)}
                    disabled={disabled}
                  />
                  Garancija postoji
                </label>
                {item.hasWarranty && (
                  <StanFileUpload
                    inputId={`equipment-warranty-${item.id}`}
                    title="Dokumentacija garancije"
                    description="PDF, JPG ili PNG — max 10 MB."
                    accept={STAN_DOCUMENT.ACCEPT}
                    formatLabels={STAN_DOCUMENT.LABELS}
                    document={item.warrantyDocument}
                    onSelect={(file) => onEquipmentWarrantySelect(index, file)}
                    onRemove={() => onEquipmentWarrantyRemove(index)}
                    disabled={disabled}
                    error={equipmentWarrantyErrors?.[index]}
                    compact
                    cta="Upload garancije"
                  />
                )}
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm stan-wizard-equipment-remove"
                onClick={() => onRemoveEquipment(index)}
                disabled={disabled}
              >
                Ukloni
              </button>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        className="btn btn-outline btn-sm"
        onClick={onAddEquipment}
        disabled={disabled}
      >
        + Dodaj opremu / uređaj
      </button>
    </FieldGroup>
    </StanSection>
  )
}

export function Step7Zgrada({ form, onChange, disabled }) {
  const sectionMeta = getStanSection7Meta(form.locationType)

  if (form.locationType === STAN_LOCATION_TYPE.OBITELJSKA_KUCA) {
    return (
      <StanSection section={sectionMeta}>
        <div className="page-alert page-alert--info">
          Stan je označen kao <strong>u kući</strong> — u ovoj sekciji nema dodatnih podataka o zgradi.
          Fizičke i tehničke karakteristike već su unesene u prethodnim koracima.
        </div>
      </StanSection>
    )
  }

  return (
    <StanSection section={sectionMeta}>
      <FieldGroup legend="Podaci o zgradi">
        <div className="stan-wizard-grid">
          <Field label="Ukupno katova zgrade">
            <input type="number" name="buildingFloors" value={form.buildingFloors} onChange={onChange} min="1" disabled={disabled} />
          </Field>
          <Field label="Godina izgradnje zgrade (opcionalno)">
            <input type="number" name="buildingYear" value={form.buildingYear} onChange={onChange} min="1800" disabled={disabled} />
          </Field>
          <Field label="OIB zgrade *">
            <input
              name="buildingOib"
              value={form.buildingOib}
              onChange={onChange}
              disabled={disabled}
              inputMode="numeric"
              maxLength={11}
              placeholder="11 znamenki"
            />
          </Field>
          <Field label="Upravitelj (opcionalno)">
            <input name="buildingManager" value={form.buildingManager} onChange={onChange} disabled={disabled} />
          </Field>
        </div>
      </FieldGroup>
    </StanSection>
  )
}

export function Step8Pravila({
  form,
  onChange,
  onHouseRulesDocumentSelect,
  onHouseRulesDocumentRemove,
  houseRulesUploadError,
  disabled,
}) {
  return (
    <StanSection section={STAN_SECTIONS[7]}>
    <FieldGroup legend="Kućni red">
      <p className="muted stan-wizard-hint">
        Odaberi standardni kućni red platforme ili uploadaj vlastiti PDF dokument.
      </p>
      <div className="stan-location-type-options">
        {HOUSE_RULES_TYPES.map((option) => (
          <label
            key={option.id}
            className={`stan-location-type-option ${form.houseRulesType === option.id ? 'stan-location-type-option--active' : ''}`}
          >
            <input
              type="radio"
              name="houseRulesType"
              value={option.id}
              checked={form.houseRulesType === option.id}
              onChange={onChange}
              disabled={disabled}
            />
            <span className="stan-location-type-label">{option.label}</span>
          </label>
        ))}
      </div>
      {form.houseRulesType === HOUSE_RULES_TYPE.STANDARD && (
        <p className="muted stan-wizard-hint">
          Primjenjuje se univerzalni kućni red SimPacTicus platforme za stanove u najmu.
        </p>
      )}
      {form.houseRulesType === HOUSE_RULES_TYPE.CUSTOM && (
        <StanFileUpload
          inputId="house-rules-upload"
          title="Prilagođeni kućni red"
          description="Obavezno. Samo PDF — max 10 MB."
          accept={STAN_PDF.ACCEPT}
          formatLabels={STAN_PDF.LABELS}
          document={form.houseRulesDocument}
          onSelect={onHouseRulesDocumentSelect}
          onRemove={onHouseRulesDocumentRemove}
          disabled={disabled}
          error={houseRulesUploadError}
          cta="Upload kućnog reda (PDF)"
        />
      )}
    </FieldGroup>
    </StanSection>
  )
}

function ReviewRow({ label, value }) {
  if (!value && value !== 0) return null
  return (
    <div className="stan-wizard-review-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export function Step9Pregled({ form }) {
  return (
    <StanSection section={STAN_SECTIONS[8]}>
      <p className="muted stan-wizard-hint">
        Provjeri sve sekcije prije slanja stana na verifikaciju.
      </p>
      <dl className="stan-wizard-review">
        <ReviewRow label="Lokacija" value={formatStanLocation(form)} />
        <ReviewRow label="Smještaj" value={getStanLocationTypeLabel(form.locationType)} />
        <ReviewRow
          label="Katastar"
          value={[
            form.cadastralMunicipality && `K.O. ${form.cadastralMunicipality}`,
            form.cadastralParcel && `čest. ${form.cadastralParcel}`,
            form.landRegistryEntry && `ZK ${form.landRegistryEntry}`,
            form.cadastralSubEntry && `poduložak ${form.cadastralSubEntry}`,
            form.cadastralUnitNumber && `stan ${form.cadastralUnitNumber}`,
          ].filter(Boolean).join(' · ')}
        />
        <ReviewRow label="Vlasnički list" value={form.ownershipDocument?.name} />
        <ReviewRow label="Nacrt stana" value={form.floorPlanDocument?.name} />
        <ReviewRow label="Opis stana" value={getStanLayoutTypeLabel(form.stanLayoutType) || null} />
        <ReviewRow label="Kvadratura" value={form.areaSqm ? `${form.areaSqm} m²` : null} />
        <ReviewRow label="Prostorije" value={form.roomCount ? `${form.roomCount} prostorij${Number(form.roomCount) === 1 ? 'a' : 'e'}` : null} />
        <ReviewRow label="Popis prostorija" value={formatRoomDetailsList(form.roomDetails)} />
        <ReviewRow
          label="Fotografije prostorija"
          value={
            countRoomPhotos(form.roomDetails) > 0
              ? `${countRoomPhotos(form.roomDetails)} / ${form.roomCount || form.roomDetails.length}`
              : null
          }
        />
        <ReviewRow
          label="Pozicija"
          value={formatFloor(
            normalizeFloorKind(form.floorKind),
            form.floorNumber === '' || form.floorNumber == null
              ? null
              : Number(form.floorNumber)
          )}
        />
        <ReviewRow label="Vanjski prostori" value={formatOutdoorSpaces(form)} />
        <ReviewRow label="Godina gradnje" value={form.yearBuilt || null} />
        <ReviewRow label="Orijentacija" value={getOrientationLabel(form.orientation)} />
        {isRenovationQuestionRequired(form.yearBuilt) && (
          <ReviewRow
            label="Zadnja renovacija"
            value={
              form.hasMajorRenovation && form.lastRenovationYear
                ? `${form.lastRenovationYear}${form.renovationOver50Percent ? ' — više od 50% stana' : ''}`
                : 'Nema zabilježene renovacije'
            }
          />
        )}
        <ReviewRow label="Grijanje" value={getHeatingTypeLabel(form.heatingType)} />
        <ReviewRow label="Energetski razred" value={form.energyClass || null} />
        <ReviewRow label="Stolarija" value={getWindowTypeLabel(form.windowType)} />
        <ReviewRow label="Instalacije" value={formatTechnicalInstallations(form)} />
        <ReviewRow label="Lift" value={formatElevator(form)} />
        <ReviewRow label="Antene" value={formatAntennas(form)} />
        <ReviewRow label="Natpis na vratima" value={form.doorSignLabel?.trim() || null} />
        <ReviewRow label="Natpis nad interfonom" value={form.intercomSignLabel?.trim() || null} />
        <ReviewRow label="Spavaće sobe" value={form.bedroomCount !== '' ? form.bedroomCount : null} />
        <ReviewRow label="Mjerila" value={formatMetersList(form.meters)} />
        <ReviewRow label="Oprema" value={formatEquipmentList(form.equipmentItems) || '—'} />
        {form.locationType === STAN_LOCATION_TYPE.ZGRADA && (
          <ReviewRow
            label="Zgrada"
            value={[
              form.buildingOib && `OIB ${form.buildingOib}`,
              form.buildingFloors && `${form.buildingFloors} katova`,
              form.buildingYear && `god. ${form.buildingYear}`,
              form.buildingManager,
            ].filter(Boolean).join(' · ') || '—'}
          />
        )}
        <ReviewRow label="Kućni red" value={formatHouseRules(form)} />
      </dl>
    </StanSection>
  )
}
