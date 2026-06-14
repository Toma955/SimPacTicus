import {
  getEquipmentItemLabel,
  getMeterTypeLabel,
  getRoomTypeLabel,
} from '../constants/stanWizard'

export function buildInitialConditionForm(object) {
  return {
    generalNote: '',
    stanConditionNote: '',
    meterReadings: (object?.meters || [])
      .filter((m) => m.serial?.trim())
      .map((m) => ({
        type: m.type,
        serial: m.serial,
        location: m.location || '',
        reading: '',
        note: '',
        photo: null,
      })),
    roomNotes: (object?.roomDetails || []).map((room, index) => ({
      index,
      type: room.type,
      label: getRoomTypeLabel(room.type) || `Prostorija ${index + 1}`,
      conditionNote: room.note?.trim() || '',
      photo: null,
    })),
    equipmentNotes: (object?.equipmentItems || []).map((item) => ({
      id: item.id,
      label: getEquipmentItemLabel(item),
      conditionNote: '',
      photo: null,
    })),
    conditionPhotos: [],
  }
}

export function validateConditionForm(form) {
  if (!form.stanConditionNote?.trim() && !form.generalNote?.trim()) {
    return 'Unesi opću napomenu o stanju stana.'
  }
  const hasReading = (form.meterReadings || []).some((m) => String(m.reading ?? '').trim() !== '')
  if ((form.meterReadings || []).length > 0 && !hasReading) {
    return 'Unesi stanje barem jednog brojila.'
  }
  return null
}

export function formatMeterLabel(meter) {
  const type = getMeterTypeLabel(meter.type)
  return `${type}: ${meter.serial}${meter.location ? ` (${meter.location})` : ''}`
}
