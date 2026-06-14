import StanFileUpload from '../../objects/stan-wizard/StanFileUpload'
import MeterIcon from '../../meters/MeterIcon'
import { hasMeterIcon } from '../../../constants/meterIcons'
import { readRoomPhotoFile } from '../../../utils/stanFiles'
import { formatMeterLabel } from '../../../utils/conditionForm'
import { STAN_IMAGE } from '../../../utils/stanFiles'

function Field({ label, children, span2 = false }) {
  return (
    <label className={span2 ? 'stan-wizard-field stan-wizard-field--span2' : 'stan-wizard-field'}>
      {label}
      {children}
    </label>
  )
}

export default function StanConditionStep({
  form,
  onChange,
  onMeterChange,
  onRoomChange,
  onEquipmentChange,
  onMeterPhoto,
  onRoomPhoto,
  onEquipmentPhoto,
  onAddConditionPhoto,
  onRemoveConditionPhoto,
  onContinue,
  loading,
  error,
  photoErrors,
}) {
  return (
    <div className="pre-contract-step">
      <header className="pre-contract-step-header">
        <h3>Stanje stana — dokumentacija</h3>
        <p className="muted">
          Zabilježi trenutno stanje prije ugovora: napomene, očitanja brojila, stanje prostorija i
          uređaja te fotografije.
        </p>
      </header>

      <div className="stan-wizard-grid">
        <Field label="Opća napomena o stanu *" span2>
          <textarea
            name="generalNote"
            value={form.generalNote}
            onChange={onChange}
            rows={3}
            placeholder="Opći dojam, vidljiva oštećenja, nedavne popravke…"
          />
        </Field>
        <Field label="Napomena o stanju stana *" span2>
          <textarea
            name="stanConditionNote"
            value={form.stanConditionNote}
            onChange={onChange}
            rows={3}
            placeholder="Detaljan opis stanja zidova, podova, sanitarija, stolarije…"
          />
        </Field>
      </div>

      {form.meterReadings?.length > 0 && (
        <section className="pre-contract-subsection">
          <h4>Brojila — očitanje i napomene</h4>
          <ul className="pre-contract-condition-list">
            {form.meterReadings.map((meter, index) => (
              <li key={`${meter.type}-${meter.serial}-${index}`} className="pre-contract-condition-row">
                <p className="pre-contract-condition-label">
                  {hasMeterIcon(meter.type) && (
                    <MeterIcon type={meter.type} className="pre-contract-meter-icon" size={24} />
                  )}
                  <span>{formatMeterLabel(meter)}</span>
                </p>
                <div className="stan-wizard-grid">
                  <Field label="Stanje brojila *">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={meter.reading}
                      onChange={(e) => onMeterChange(index, 'reading', e.target.value)}
                      placeholder="npr. 12345.6"
                    />
                  </Field>
                  <Field label="Napomena">
                    <input
                      type="text"
                      value={meter.note}
                      onChange={(e) => onMeterChange(index, 'note', e.target.value)}
                      placeholder="Lokacija, zajedničko…"
                    />
                  </Field>
                </div>
                <StanFileUpload
                  inputId={`meter-photo-${index}`}
                  title="Fotografija brojila"
                  compact
                  optional
                  accept={STAN_IMAGE.ACCEPT}
                  formatLabels={STAN_IMAGE.LABELS}
                  document={meter.photo}
                  onSelect={(file) => onMeterPhoto(index, file)}
                  onRemove={() => onMeterPhoto(index, null)}
                  cta="Slikaj brojilo"
                />
                {photoErrors?.[`meter-${index}`] && (
                  <p className="form-error">{photoErrors[`meter-${index}`]}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {form.roomNotes?.length > 0 && (
        <section className="pre-contract-subsection">
          <h4>Prostorije — stanje i napomene</h4>
          <ul className="pre-contract-condition-list">
            {form.roomNotes.map((room, index) => (
              <li key={room.index} className="pre-contract-condition-row">
                <p className="pre-contract-condition-label">{room.label}</p>
                <Field label="Napomena o stanju">
                  <textarea
                    rows={2}
                    value={room.conditionNote}
                    onChange={(e) => onRoomChange(index, 'conditionNote', e.target.value)}
                    placeholder="Stanje poda, zidova, oprema u prostoriji…"
                  />
                </Field>
                <StanFileUpload
                  inputId={`room-photo-${index}`}
                  title="Fotografija prostorije"
                  compact
                  optional
                  accept={STAN_IMAGE.ACCEPT}
                  formatLabels={STAN_IMAGE.LABELS}
                  document={room.photo}
                  onSelect={(file) => onRoomPhoto(index, file)}
                  onRemove={() => onRoomPhoto(index, null)}
                  cta="Slikaj prostoriju"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {form.equipmentNotes?.length > 0 && (
        <section className="pre-contract-subsection">
          <h4>Uređaji — stanje i napomene</h4>
          <ul className="pre-contract-condition-list">
            {form.equipmentNotes.map((item, index) => (
              <li key={item.id} className="pre-contract-condition-row">
                <p className="pre-contract-condition-label">{item.label}</p>
                <Field label="Napomena o uređaju">
                  <textarea
                    rows={2}
                    value={item.conditionNote}
                    onChange={(e) => onEquipmentChange(index, 'conditionNote', e.target.value)}
                    placeholder="Funkcionalnost, vidljiva oštećenja, garancija…"
                  />
                </Field>
                <StanFileUpload
                  inputId={`equipment-photo-${index}`}
                  title="Fotografija uređaja"
                  compact
                  optional
                  accept={STAN_IMAGE.ACCEPT}
                  formatLabels={STAN_IMAGE.LABELS}
                  document={item.photo}
                  onSelect={(file) => onEquipmentPhoto(index, file)}
                  onRemove={() => onEquipmentPhoto(index, null)}
                  cta="Slikaj uređaj"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="pre-contract-subsection">
        <h4>Dodatne fotografije stana</h4>
        <StanFileUpload
          inputId="condition-photo-add"
          title="Opće fotografije stanja"
          description="Dodatne slike koje nisu vezane uz pojedino brojilo ili prostoriju."
          optional
          accept={STAN_IMAGE.ACCEPT}
          formatLabels={STAN_IMAGE.LABELS}
          document={null}
          onSelect={onAddConditionPhoto}
          cta="Dodaj fotografiju"
        />
        {form.conditionPhotos?.length > 0 && (
          <ul className="pre-contract-photo-chips">
            {form.conditionPhotos.map((photo, index) => (
              <li key={photo.name + index}>
                {photo.name}
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => onRemoveConditionPhoto(index)}>
                  Ukloni
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {error && <p className="form-error">{error}</p>}

      <div className="pre-contract-actions">
        <button type="button" className="btn btn-primary" onClick={onContinue} disabled={loading}>
          {loading ? 'Spremanje…' : 'Spremi i nastavi na jamstvo'}
        </button>
      </div>
    </div>
  )
}
