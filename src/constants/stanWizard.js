import {
  DEFAULT_COUNTRY,
  DEFAULT_OBJECT_TYPE,
  FLOOR_KIND,
  STAN_ORIENTATIONS,
  buildStanDisplayName,
  normalizeFloorKind,
  parseFloorNumber,
  validateFloorNumber,
} from './objects'

export const STAN_SECTIONS = [
  {
    id: 1,
    key: 'identifikacija',
    title: 'Identifikacija & dokumentacija',
    subtitle: 'Katastar, vlasništvo, adresa, nacrt stana',
  },
  {
    id: 2,
    key: 'fizicke',
    title: 'Fizičke karakteristike',
    subtitle: 'Kvadratura, pozicija, prostorije, vanjski prostori, gradnja',
  },
  {
    id: 3,
    key: 'tehnicki',
    title: 'Tehnički podaci',
    subtitle: 'Grijanje, stolarija, instalacije, lift, natpisi',
  },
  {
    id: 4,
    key: 'mjerila',
    title: 'Mjerila',
    subtitle: 'Brojila i serijski brojevi',
  },
  {
    id: 5,
    key: 'prostorije',
    title: 'Prostorije + fotografije',
    subtitle: 'Vrste prostorija, fotografije, spavaće sobe',
  },
  {
    id: 6,
    key: 'oprema',
    title: 'Oprema / uređaji',
    subtitle: 'Popis opreme u stanu',
  },
  {
    id: 7,
    key: 'zgrada',
    title: 'Zgrada',
    subtitle: 'Opcionalno — ako stan u zgradi',
    optional: true,
  },
  {
    id: 8,
    key: 'pravila',
    title: 'Kućni red',
    subtitle: 'Standardni ili prilagođeni PDF dokument',
  },
  {
    id: 9,
    key: 'pregled',
    title: 'Pregled',
    subtitle: 'Slanje na verifikaciju',
  },
]

/** @deprecated use STAN_SECTIONS */
export const STAN_WIZARD_STEPS = STAN_SECTIONS

export const STAN_SECTION_COUNT = STAN_SECTIONS.length

/** Pilot: slobodna navigacija kroz sekcije bez validacije */
export const STAN_WIZARD_FREE_NAV = true

export const VERIFICATION_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending_verification',
  APPROVED: 'approved',
}

export const VERIFICATION_STATUS_LABELS = {
  [VERIFICATION_STATUS.DRAFT]: 'Nacrt',
  [VERIFICATION_STATUS.PENDING]: 'Na verifikaciji',
  [VERIFICATION_STATUS.APPROVED]: 'Verificiran',
}

export const OWNERSHIP_TYPES = [
  { id: 'vlasnicki_list', label: 'Vlasnički list' },
  { id: 'zk_izvadak', label: 'ZK izvadak' },
  { id: 'ugovor', label: 'Ugovor / drugi dokument' },
]

export const STAN_LOCATION_TYPE = {
  ZGRADA: 'zgrada',
  OBITELJSKA_KUCA: 'obiteljska_kuca',
}

export const STAN_LOCATION_TYPES = [
  {
    id: STAN_LOCATION_TYPE.ZGRADA,
    label: 'Stan je u zgradi',
    description: 'Višestambena zgrada, stambeni blok',
  },
  {
    id: STAN_LOCATION_TYPE.OBITELJSKA_KUCA,
    label: 'Stan je u kući',
    description: 'Stan u kući s jednom ili više stambenih jedinica',
  },
]

export const STAN_LOCATION_TYPE_LABELS = Object.fromEntries(
  STAN_LOCATION_TYPES.map((t) => [t.id, t.label])
)

export function getStanLocationTypeLabel(typeId) {
  return STAN_LOCATION_TYPE_LABELS[typeId] ?? typeId
}

/** Naslov i podnaslov sekcije 7 ovisno o smještaju iz identifikacije */
export function getStanSection7Meta(locationType) {
  const base = STAN_SECTIONS[6]
  if (locationType === STAN_LOCATION_TYPE.OBITELJSKA_KUCA) {
    return {
      ...base,
      key: 'kuca',
      title: 'Kuća',
      subtitle: 'Podaci o obiteljskoj kući',
      optional: false,
    }
  }
  return {
    ...base,
    key: 'zgrada',
    title: 'Zgrada',
    subtitle: 'Podaci o zgradi',
    optional: false,
  }
}

export const HEATING_TYPES = [
  { id: 'centralno', label: 'Centralno grijanje' },
  { id: 'plin', label: 'Plinsko' },
  { id: 'struja', label: 'Električno' },
  { id: 'daljinsko', label: 'Daljinsko' },
  { id: 'nema', label: 'Nema grijanja' },
]

export const ENERGY_CLASSES = ['A+', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'Nepoznato']

export const WINDOW_TYPES = [
  { id: 'pvc', label: 'PVC stolarija' },
  { id: 'drvo', label: 'Drvena stolarija' },
  { id: 'aluminij', label: 'Aluminijska stolarija' },
  { id: 'mesano', label: 'Mješovito' },
]

export const METER_TYPES = [
  { id: 'struja', label: 'Struja' },
  { id: 'voda', label: 'Voda' },
  { id: 'plin', label: 'Plin' },
  { id: 'toplana', label: 'Toplana' },
  { id: 'internet', label: 'Internet' },
  { id: 'telefon_fiksni', label: 'Telefon (fiksni)' },
]

export const METER_TYPE_LABELS = Object.fromEntries(METER_TYPES.map((t) => [t.id, t.label]))

/** Zajedničko mjerilo — samo struja i voda */
export const SHARED_METER_TYPES = ['struja', 'voda']

export function canMeterBeShared(typeId) {
  return SHARED_METER_TYPES.includes(typeId)
}

export function getMeterTypeLabel(typeId) {
  return METER_TYPE_LABELS[typeId] ?? typeId
}

export function formatMeterEntry(meter) {
  if (!meter?.serial?.trim()) return null
  const label = getMeterTypeLabel(meter.type)
  const shared = canMeterBeShared(meter.type) && meter.isShared ? ' · zajedničko' : ''
  const location = meter.location?.trim() ? ` (${meter.location.trim()})` : ''
  return `${label}: ${meter.serial.trim()}${shared}${location}`
}

export function formatMetersList(meters) {
  if (!meters?.length) return null
  const entries = meters.map(formatMeterEntry).filter(Boolean)
  return entries.length ? entries.join(' · ') : null
}

export const ELEVATOR_TYPE = {
  OBICNI: 'obicni',
  TERETNI: 'teretni',
  OBICNI_I_TERETNI: 'obicni_i_teretni',
}

export const ELEVATOR_TYPES = [
  { id: ELEVATOR_TYPE.OBICNI, label: 'Obični lift' },
  { id: ELEVATOR_TYPE.TERETNI, label: 'Teretni lift' },
  { id: ELEVATOR_TYPE.OBICNI_I_TERETNI, label: 'Obični i teretni lift' },
]

export const ELEVATOR_TYPE_LABELS = Object.fromEntries(ELEVATOR_TYPES.map((t) => [t.id, t.label]))

export function getElevatorTypeLabel(typeId) {
  return ELEVATOR_TYPE_LABELS[typeId] ?? typeId
}

export function getHeatingTypeLabel(typeId) {
  return HEATING_TYPES.find((t) => t.id === typeId)?.label ?? typeId
}

export function getWindowTypeLabel(typeId) {
  return WINDOW_TYPES.find((t) => t.id === typeId)?.label ?? typeId
}

export function formatTechnicalInstallations(stan) {
  const parts = [
    stan.hasInternetInstallation && 'internet instalacija',
    stan.hasAirConditioning && 'klima uređaj',
  ].filter(Boolean)
  return parts.length ? parts.join(', ') : null
}

export function formatElevator(stan) {
  if (!stan.hasElevator) return 'Nema lifta'
  return getElevatorTypeLabel(stan.elevatorType) || 'Lift'
}

export const EQUIPMENT_OPTIONS = [
  { id: 'frizider', label: 'Hladnjak' },
  { id: 'stedar', label: 'Štednjak / ploča' },
  { id: 'pecnica', label: 'Pećnica' },
  { id: 'perilica', label: 'Perilica rublja' },
  { id: 'susilica', label: 'Sušilica rublja' },
  { id: 'perilica_posuda', label: 'Perilica posuđa' },
  { id: 'mikrovalna', label: 'Mikrovalna' },
  { id: 'klima', label: 'Klima uređaj' },
  { id: 'tv', label: 'Televizor' },
  { id: 'bojler', label: 'Bojler' },
  { id: 'aspirator', label: 'Aspirator / napa' },
  { id: 'zamrzivac', label: 'Zamrzivač' },
  { id: 'kavni_aparat', label: 'Kavni aparat' },
  { id: 'usisavac', label: 'Usisavač' },
]

export const EQUIPMENT_PRESET_LABELS = Object.fromEntries(
  EQUIPMENT_OPTIONS.map((o) => [o.id, o.label])
)

export const EQUIPMENT_CUSTOM_TYPE = 'custom'

export function createEquipmentItemId() {
  return `eq-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function createEmptyEquipmentItem() {
  return {
    id: createEquipmentItemId(),
    type: '',
    customName: '',
    hasWarranty: false,
    warrantyDocument: null,
  }
}

export function getEquipmentItemLabel(item) {
  if (!item) return ''
  if (item.type === EQUIPMENT_CUSTOM_TYPE) return item.customName?.trim() || 'Ostalo'
  return EQUIPMENT_PRESET_LABELS[item.type] ?? item.type
}

export function formatEquipmentList(items) {
  if (!items?.length) return null
  return items
    .map((item) => {
      const label = getEquipmentItemLabel(item)
      if (!label) return null
      return item.hasWarranty ? `${label} (garancija)` : label
    })
    .filter(Boolean)
    .join(', ')
}

export function formatAntennas(stan) {
  const parts = [
    stan.hasRadioAntenna && 'radio antena',
    stan.hasSatelliteAntenna && 'satelitska antena',
  ].filter(Boolean)
  return parts.length ? parts.join(', ') : null
}

export const HOUSE_RULES_TYPE = {
  STANDARD: 'standard',
  CUSTOM: 'custom',
}

export const HOUSE_RULES_TYPES = [
  { id: HOUSE_RULES_TYPE.STANDARD, label: 'Standardni kućni red' },
  { id: HOUSE_RULES_TYPE.CUSTOM, label: 'Prilagođeni kućni red (PDF)' },
]

export function validateOib(oib) {
  const digits = String(oib).replace(/\s/g, '')
  if (!/^\d{11}$/.test(digits)) return false
  let a = 10
  for (let i = 0; i < 10; i++) {
    a = (a + Number(digits[i])) % 10
    if (a === 0) a = 10
    a = (a * 2) % 11
  }
  let control = 11 - a
  if (control === 10) control = 0
  return control === Number(digits[10])
}

export function formatHouseRules(form) {
  if (form.houseRulesType === HOUSE_RULES_TYPE.CUSTOM) {
    return form.houseRulesDocument?.name
      ? `Prilagođeni — ${form.houseRulesDocument.name}`
      : 'Prilagođeni kućni red (PDF)'
  }
  return 'Standardni kućni red'
}

/**
 * Vrste prostorija prema hrvatskoj stambenoj nomenklaturi
 * (prostorni planovi, energetski certifikati, etažni elaborati, tržište najma).
 */
export const ROOM_TYPE = {
  DRUGO: 'drugo',
}

export const ROOM_TYPE_GROUPS = [
  {
    id: 'dnevni',
    label: 'Dnevni prostori',
    types: [
      { id: 'dnevni_boravak', label: 'Dnevni boravak' },
      { id: 'dnevna_soba', label: 'Dnevna soba' },
      { id: 'blagovaona', label: 'Blagovaona' },
      { id: 'trpezarija', label: 'Trpezarija' },
      { id: 'obiteljska_soba', label: 'Obiteljska soba' },
      { id: 'salon', label: 'Salon' },
    ],
  },
  {
    id: 'spavanje',
    label: 'Spavaće i radne prostorije',
    types: [
      { id: 'spavaca_soba', label: 'Spavaća soba' },
      { id: 'djecja_soba', label: 'Dječja soba' },
      { id: 'gostinska_soba', label: 'Gostinska soba' },
      { id: 'radna_soba', label: 'Radna soba / kabinet' },
      { id: 'soba', label: 'Soba' },
      { id: 'sobica', label: 'Sobica' },
      { id: 'spavaca_galerija', label: 'Spavaća galerija (antresola)' },
    ],
  },
  {
    id: 'kuhinja',
    label: 'Kuhinjski prostori',
    types: [
      { id: 'kuhinja', label: 'Kuhinja' },
      { id: 'pomocna_kuhinja', label: 'Pomoćna kuhinja' },
      { id: 'natavna_kuhinja', label: 'Natavna kuhinja' },
      { id: 'sparet', label: 'Šparet' },
      { id: 'pantry', label: 'Ostava za namirnice (pantry)' },
    ],
  },
  {
    id: 'sanitarije',
    label: 'Sanitarije',
    types: [
      { id: 'kupaona', label: 'Kupaona' },
      { id: 'kupaonica', label: 'Kupaonica' },
      { id: 'wc', label: 'WC / toalet' },
      { id: 'predwc', label: 'Predwc' },
      { id: 'predkupaona', label: 'Predkupaona' },
      { id: 'kada', label: 'Kada (zasebni prostor)' },
      { id: 'tus_kabina', label: 'Tuš kabina (zasebni prostor)' },
    ],
  },
  {
    id: 'promet',
    label: 'Hodnici i predprostori',
    types: [
      { id: 'hodnik', label: 'Hodnik' },
      { id: 'distributivni_hodnik', label: 'Distributivni hodnik' },
      { id: 'predsoblje', label: 'Predsoblje' },
      { id: 'ulazni_hol', label: 'Ulazni hol / vestibul' },
      { id: 'predulaz', label: 'Predulaz' },
      { id: 'stepeniste', label: 'Stepenište (unutarnje)' },
      { id: 'liftni_hol', label: 'Liftni hol' },
    ],
  },
  {
    id: 'pomocne',
    label: 'Pomoćne i spremišne prostorije',
    types: [
      { id: 'garderoba', label: 'Garderoba' },
      { id: 'garderobna', label: 'Garderobna' },
      { id: 'spremiste', label: 'Spremište' },
      { id: 'ostava', label: 'Ostava' },
      { id: 'opo', label: 'Prostor za odlaganje (OPO)' },
      { id: 'podrum', label: 'Podrum (u sklopu stana)' },
      { id: 'suteren', label: 'Suteren (u sklopu stana)' },
      { id: 'tavan', label: 'Tavan / podstrešje' },
      { id: 'antresola', label: 'Antresola' },
    ],
  },
  {
    id: 'tehnicke',
    label: 'Tehničke i servisne prostorije',
    types: [
      { id: 'praonica', label: 'Praonica' },
      { id: 'susarnica', label: 'Sušarnica' },
      { id: 'utility', label: 'Utility / strojarnica' },
      { id: 'kotlovnica', label: 'Kotlovnica' },
      { id: 'garaza', label: 'Garaža (u sklopu stana)' },
    ],
  },
  {
    id: 'vanjski',
    label: 'Vanjski prostori u sklopu jedinice',
    types: [
      { id: 'balkon', label: 'Balkon' },
      { id: 'loggia', label: 'Lođa / loggia' },
      { id: 'terasa', label: 'Terasa' },
      { id: 'loza', label: 'Loza' },
      { id: 'atrij', label: 'Atrij / unutarnje dvorište' },
    ],
  },
  {
    id: 'ostalo',
    label: 'Ostalo',
    types: [{ id: ROOM_TYPE.DRUGO, label: 'Drugo (ručni unos)' }],
  },
]

export const ROOM_TYPES = ROOM_TYPE_GROUPS.flatMap((g) => g.types)

export const ROOM_TYPE_LABELS = Object.fromEntries(ROOM_TYPES.map((t) => [t.id, t.label]))

export function getRoomTypeLabel(typeId) {
  return ROOM_TYPE_LABELS[typeId] ?? typeId
}

export function formatRoomDetail(room) {
  if (!room?.type) return null
  if (room.type === ROOM_TYPE.DRUGO && room.note?.trim()) return room.note.trim()
  const label = getRoomTypeLabel(room.type)
  if (room.type === ROOM_TYPE.DRUGO) return null
  return room.note?.trim() ? `${label} (${room.note.trim()})` : label
}

export function formatRoomDetailsList(rooms) {
  if (!rooms?.length) return null
  const labels = rooms.map(formatRoomDetail).filter(Boolean)
  return labels.length ? labels.join(', ') : null
}

export function countRoomPhotos(rooms) {
  return rooms?.filter((r) => r.photo?.name).length ?? 0
}

/** Opis stana prema uobičajenoj hrvatskoj nomenklaturi najma */
export const STAN_LAYOUT_TYPE = {
  GARSONJERA: 'garsonjera',
  JEDNOSOBAN: 'jednosoban',
  VISOSOBAN: 'visesoban',
  PENTHOUSE: 'penthouse',
}

export const STAN_LAYOUT_TYPES = [
  { id: STAN_LAYOUT_TYPE.GARSONJERA, label: 'Garsonjera' },
  { id: STAN_LAYOUT_TYPE.JEDNOSOBAN, label: 'Jednosoban' },
  { id: STAN_LAYOUT_TYPE.VISOSOBAN, label: 'Višesoban' },
  { id: STAN_LAYOUT_TYPE.PENTHOUSE, label: 'Penthouse' },
]

export const STAN_LAYOUT_TYPE_LABELS = Object.fromEntries(
  STAN_LAYOUT_TYPES.map((t) => [t.id, t.label])
)

export function getStanLayoutTypeLabel(typeId) {
  return STAN_LAYOUT_TYPE_LABELS[typeId] ?? typeId
}

/** Standardna visina stropa u metrima — koristi se ako korisnik ne unese drugačije */
export const STANDARD_CEILING_HEIGHT = 2.6

export function syncRoomDetails(roomDetails, count) {
  const safeCount = Math.max(0, Number(count) || 0)
  return Array.from({ length: safeCount }, (_, i) => {
    const existing = roomDetails?.[i]
    return existing ? { ...existing } : { type: '', note: '', photo: null }
  })
}

export function getInitialStanForm() {
  return {
    // Korak 1
    address: '',
    city: '',
    country: DEFAULT_COUNTRY,
    county: '',
    cadastralMunicipality: '',
    cadastralParcel: '',
    cadastralSubEntry: '',
    cadastralUnitNumber: '',
    landRegistryEntry: '',
    ownershipType: OWNERSHIP_TYPES[0].id,
    ownershipNote: '',
    ownershipDocument: null,
    floorPlanDocument: null,
    locationType: STAN_LOCATION_TYPE.ZGRADA,
    // Korak 2
    floorKind: FLOOR_KIND.KAT,
    floorNumber: '1',
    areaSqm: '',
    stanLayoutType: '',
    roomCount: '',
    balconyCount: '',
    terraceCount: '',
    hasCourtyard: false,
    hasParkingOrGarage: false,
    hasStorage: false,
    hasExternalRoom: false,
    orientation: STAN_ORIENTATIONS[0].id,
    yearBuilt: '',
    hasMajorRenovation: false,
    lastRenovationYear: '',
    renovationOver50Percent: false,
    // Korak 3
    heatingType: HEATING_TYPES[0].id,
    energyClass: ENERGY_CLASSES[4],
    windowType: WINDOW_TYPES[0].id,
    hasInternetInstallation: true,
    hasAirConditioning: false,
    hasRadioAntenna: false,
    hasSatelliteAntenna: false,
    hasElevator: false,
    elevatorType: ELEVATOR_TYPE.OBICNI,
    doorSignLabel: '',
    intercomSignLabel: '',
    // Korak 4
    meters: [{ type: 'struja', serial: '', location: '', isShared: false }],
    // Korak 5
    bedroomCount: '',
    roomDetails: [],
    roomsDescription: '',
    // Korak 6
    equipmentItems: [],
    // Korak 7
    inBuilding: true,
    buildingFloors: '',
    buildingYear: '',
    buildingOib: '',
    buildingManager: '',
    // Korak 8
    houseRulesType: HOUSE_RULES_TYPE.STANDARD,
    houseRulesDocument: null,
  }
}

export function validateStanWizardStep(step, form) {
  switch (step) {
    case 1: {
      if (!form.cadastralMunicipality.trim() || !form.cadastralParcel.trim()) {
        return 'Katastarska općina i broj čestice su obavezni.'
      }
      if (!form.landRegistryEntry.trim()) {
        return 'Broj ZK uloška je obavezan.'
      }
      if (!form.ownershipDocument?.name) {
        return 'Upload vlasničkog lista je obavezan.'
      }
      if (!form.locationType) {
        return 'Odaberi je li stan dio zgrade ili obiteljske kuće.'
      }
      if (!form.address.trim() || !form.city.trim() || !form.country.trim() || !form.county) {
        return 'Adresa, grad, država i županija su obavezni.'
      }
      return null
    }
    case 2: {
      if (!form.floorKind) return 'Odaberi poziciju stana u zgradi.'
      const floorError = validateFloorNumber(form.floorKind, form.floorNumber)
      if (floorError) return floorError
      const area = Number(form.areaSqm)
      if (!area || area <= 0) return 'Kvadratura mora biti veća od 0.'
      if (!form.stanLayoutType) return 'Odaberi opis stana (garsonjera, jednosoban, višesoban, penthouse).'
      const rooms = Number(form.roomCount)
      if (!rooms || rooms < 1) return 'Broj prostorija mora biti najmanje 1.'
      const balconies = form.balconyCount === '' ? null : Number(form.balconyCount)
      if (balconies != null && (Number.isNaN(balconies) || balconies < 0)) {
        return 'Broj balkona mora biti 0 ili više.'
      }
      const terraces = form.terraceCount === '' ? null : Number(form.terraceCount)
      if (terraces != null && (Number.isNaN(terraces) || terraces < 0)) {
        return 'Broj terasa mora biti 0 ili više.'
      }
      if (!form.orientation) return 'Orijentacija stana je obavezna.'
      const yearBuilt = Number(form.yearBuilt)
      const currentYear = new Date().getFullYear()
      if (!yearBuilt || yearBuilt < 1800 || yearBuilt > currentYear) {
        return 'Godina gradnje mora biti ispravna.'
      }
      if (form.hasMajorRenovation && isRenovationQuestionRequired(yearBuilt)) {
        if (!form.renovationOver50Percent) {
          return 'Označi da je renovacija obuhvatila više od 50% stana.'
        }
        const renovationYear = Number(form.lastRenovationYear)
        if (!renovationYear || renovationYear < yearBuilt || renovationYear > currentYear) {
          return 'Godina zadnje renovacije mora biti između godine gradnje i danas.'
        }
      }
      return null
    }
    case 3: {
      if (form.hasElevator && !form.elevatorType) {
        return 'Odaberi vrstu lifta (obični, teretni ili oba).'
      }
      return null
    }
    case 4: {
      const validMeters = form.meters.filter((m) => m.serial.trim())
      if (validMeters.length === 0) return 'Unesi barem jedno mjerilo s serijskim brojem.'
      return null
    }
    case 5: {
      const rooms = Number(form.roomCount)
      if (!rooms || rooms < 1) {
        return 'Prvo unesi broj prostorija u sekciji Fizičke karakteristike.'
      }
      if (!form.roomDetails || form.roomDetails.length !== rooms) {
        return `Popuni svih ${rooms} prostorija.`
      }
      const missingType = form.roomDetails.findIndex((r) => !r.type)
      if (missingType !== -1) {
        return `Odaberi vrstu prostorije ${missingType + 1}.`
      }
      const missingDrugoNote = form.roomDetails.findIndex(
        (r) => r.type === ROOM_TYPE.DRUGO && !r.note?.trim()
      )
      if (missingDrugoNote !== -1) {
        return `Unesi naziv za prostoriju ${missingDrugoNote + 1} (Drugo).`
      }
      const bedrooms = Number(form.bedroomCount)
      if (Number.isNaN(bedrooms) || bedrooms < 0) return 'Broj spavaćih soba nije ispravan.'
      if (bedrooms > rooms) return 'Spavaćih soba ne može biti više od ukupnog broja prostorija.'
      return null
    }
    case 6: {
      for (let i = 0; i < form.equipmentItems.length; i++) {
        const item = form.equipmentItems[i]
        if (!item.type) {
          return `Odaberi vrstu opreme / uređaja ${i + 1}.`
        }
        if (item.type === EQUIPMENT_CUSTOM_TYPE && !item.customName?.trim()) {
          return `Unesi naziv opreme / uređaja ${i + 1}.`
        }
        if (item.hasWarranty && !item.warrantyDocument?.name) {
          return `Upload dokumentacije garancije za stavku ${i + 1}.`
        }
      }
      return null
    }
    case 7: {
      if (form.locationType === STAN_LOCATION_TYPE.ZGRADA) {
        if (!form.buildingOib?.trim()) {
          return 'OIB zgrade je obavezan.'
        }
        if (!validateOib(form.buildingOib)) {
          return 'OIB zgrade nije ispravan (11 znamenki).'
        }
      }
      return null
    }
    case 8: {
      if (form.houseRulesType === HOUSE_RULES_TYPE.CUSTOM && !form.houseRulesDocument?.name) {
        return 'Upload PDF dokumenta prilagođenog kućnog reda.'
      }
      return null
    }
    case 9:
      return null
    default:
      return null
  }
}

/** Renovacija se pita samo ako je stan stariji ili jednak ovome (≥6 godina) */
export const STAN_RENOVATION_MIN_AGE_YEARS = 6

export function isRenovationQuestionRequired(yearBuilt) {
  const year = Number(yearBuilt)
  if (!year) return false
  const age = new Date().getFullYear() - year
  return age >= STAN_RENOVATION_MIN_AGE_YEARS
}

export function formatRenovation(stan) {
  if (!isRenovationQuestionRequired(stan.yearBuilt)) return null
  if (!stan.hasMajorRenovation || !stan.lastRenovationYear) return null
  return `${stan.lastRenovationYear}${stan.renovationOver50Percent ? ' (>50% stana)' : ''}`
}

export function formatOutdoorSpaces(stan) {
  const parts = []
  if (stan.balconyCount != null && stan.balconyCount !== '') {
    parts.push(`${stan.balconyCount} balkon${Number(stan.balconyCount) === 1 ? '' : 'a'}`)
  }
  if (stan.terraceCount != null && stan.terraceCount !== '') {
    parts.push(`${stan.terraceCount} teras${Number(stan.terraceCount) === 1 ? 'a' : 'e'}`)
  }
  const extras = [
    stan.hasCourtyard && 'dvorište',
    stan.hasParkingOrGarage && 'parking/garaža',
    stan.hasStorage && 'spremište',
    stan.hasExternalRoom && 'odvojena prostorija',
  ].filter(Boolean)
  if (extras.length) parts.push(extras.join(', '))
  return parts.length ? parts.join(' · ') : null
}

export function buildStanPayload(form, { autoVerify = false } = {}) {
  const payload = {
    type: DEFAULT_OBJECT_TYPE,
    address: form.address.trim(),
    city: form.city.trim(),
    country: form.country.trim(),
    county: form.county,
    cadastralMunicipality: form.cadastralMunicipality.trim(),
    cadastralParcel: form.cadastralParcel.trim(),
    cadastralSubEntry: form.cadastralSubEntry.trim(),
    cadastralUnitNumber: form.cadastralUnitNumber.trim(),
    landRegistryEntry: form.landRegistryEntry.trim(),
    ownershipType: form.ownershipType,
    ownershipNote: form.ownershipNote.trim(),
    ownershipDocument: form.ownershipDocument,
    floorPlanDocument: form.floorPlanDocument,
    locationType: form.locationType,
    areaSqm: Number(form.areaSqm),
    stanLayoutType: form.stanLayoutType,
    roomCount: Number(form.roomCount),
    balconyCount: form.balconyCount === '' ? null : Number(form.balconyCount),
    terraceCount: form.terraceCount === '' ? null : Number(form.terraceCount),
    hasCourtyard: form.hasCourtyard,
    hasParkingOrGarage: form.hasParkingOrGarage,
    hasStorage: form.hasStorage,
    hasExternalRoom: form.hasExternalRoom,
    floorKind: normalizeFloorKind(form.floorKind),
    floorNumber: parseFloorNumber(form.floorKind, form.floorNumber),
    orientation: form.orientation,
    ceilingHeight: STANDARD_CEILING_HEIGHT,
    yearBuilt: Number(form.yearBuilt),
    hasMajorRenovation: isRenovationQuestionRequired(form.yearBuilt)
      ? form.hasMajorRenovation
      : false,
    lastRenovationYear:
      isRenovationQuestionRequired(form.yearBuilt) && form.hasMajorRenovation
        ? Number(form.lastRenovationYear)
        : null,
    renovationOver50Percent:
      isRenovationQuestionRequired(form.yearBuilt) && form.hasMajorRenovation
        ? form.renovationOver50Percent
        : false,
    heatingType: form.heatingType,
    energyClass: form.energyClass,
    windowType: form.windowType,
    hasInternetInstallation: form.hasInternetInstallation,
    hasAirConditioning: form.hasAirConditioning,
    hasRadioAntenna: form.hasRadioAntenna,
    hasSatelliteAntenna: form.hasSatelliteAntenna,
    hasElevator: form.hasElevator,
    elevatorType: form.hasElevator ? form.elevatorType : null,
    doorSignLabel: form.doorSignLabel.trim(),
    intercomSignLabel: form.intercomSignLabel.trim(),
    meters: form.meters
      .filter((m) => m.serial.trim())
      .map((m) => ({
        type: m.type,
        serial: m.serial.trim(),
        location: m.location?.trim() || '',
        isShared: canMeterBeShared(m.type) && !!m.isShared,
      })),
    bedroomCount: Number(form.bedroomCount),
    roomDetails: syncRoomDetails(form.roomDetails, form.roomCount).map((r) => ({
      type: r.type,
      note: r.note?.trim() || '',
      photo: r.photo ?? null,
    })),
    roomsDescription: form.roomsDescription.trim(),
    equipmentItems: form.equipmentItems.map((item) => ({
      id: item.id,
      type: item.type,
      customName: item.type === EQUIPMENT_CUSTOM_TYPE ? item.customName.trim() : '',
      hasWarranty: item.hasWarranty,
      warrantyDocument: item.hasWarranty ? item.warrantyDocument : null,
    })),
    inBuilding: form.locationType === STAN_LOCATION_TYPE.ZGRADA,
    building:
      form.locationType === STAN_LOCATION_TYPE.ZGRADA
        ? {
            floors: form.buildingFloors ? Number(form.buildingFloors) : null,
            yearBuilt: form.buildingYear ? Number(form.buildingYear) : null,
            oib: form.buildingOib.trim(),
            manager: form.buildingManager.trim(),
          }
        : null,
    houseRules: {
      type: form.houseRulesType,
      document:
        form.houseRulesType === HOUSE_RULES_TYPE.CUSTOM ? form.houseRulesDocument : null,
    },
    verificationStatus: autoVerify
      ? VERIFICATION_STATUS.APPROVED
      : VERIFICATION_STATUS.PENDING,
    submittedAt: new Date().toISOString(),
    ...(autoVerify ? { verifiedAt: new Date().toISOString() } : {}),
  }

  return {
    ...payload,
    name: buildStanDisplayName(payload),
  }
}
