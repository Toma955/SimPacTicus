export const OBJECT_LIMITS = {
  MAX: 10,
  MIN_FOR_CONTRACT: 1,
}

export const OBJECT_STORAGE_KEY = 'simpacticus-preview-objects'

/** Pilot: samo stan. Kuća dolazi kasnije — drugačiji pravilnik. */
export const OBJECT_TYPE = {
  STAN: 'stan',
}

export const DEFAULT_OBJECT_TYPE = OBJECT_TYPE.STAN

export const DEFAULT_COUNTRY = 'Hrvatska'

export const FLOOR_KIND = {
  ISPOD_ZEMLJE: 'ispod_zemlje',
  RAZINA_ZEMLJE: 'razina_zemlje',
  MEDUKAT: 'medukat',
  KAT: 'kat',
  POTKROVLJE: 'potkrovje',
}

export const FLOOR_KIND_LABELS = {
  [FLOOR_KIND.ISPOD_ZEMLJE]: 'Ispod zemlje',
  [FLOOR_KIND.RAZINA_ZEMLJE]: 'U razini zemlje',
  [FLOOR_KIND.MEDUKAT]: 'U međukatu',
  [FLOOR_KIND.KAT]: 'Na katu',
  [FLOOR_KIND.POTKROVLJE]: 'Dio potkrovja',
}

/** Zastarjele vrijednosti iz ranijih verzija */
const LEGACY_FLOOR_KIND_MAP = {
  prizemlje: FLOOR_KIND.RAZINA_ZEMLJE,
  suteren: FLOOR_KIND.ISPOD_ZEMLJE,
  minus: FLOOR_KIND.ISPOD_ZEMLJE,
  kat: FLOOR_KIND.KAT,
}

export function normalizeFloorKind(floorKind) {
  return LEGACY_FLOOR_KIND_MAP[floorKind] ?? floorKind
}

export function getDefaultFloorNumber(floorKind) {
  switch (normalizeFloorKind(floorKind)) {
    case FLOOR_KIND.ISPOD_ZEMLJE:
      return '-1'
    case FLOOR_KIND.RAZINA_ZEMLJE:
      return '0'
    case FLOOR_KIND.MEDUKAT:
      return '0.5'
    case FLOOR_KIND.KAT:
      return '1'
    case FLOOR_KIND.POTKROVLJE:
      return '1'
    default:
      return ''
  }
}

export function floorKindUsesNumberInput(floorKind) {
  return normalizeFloorKind(floorKind) !== FLOOR_KIND.RAZINA_ZEMLJE
}

export function normalizeMezzanineFloor(value) {
  const n = Number(value)
  if (Number.isNaN(n) || n < 0.5) return '0.5'
  return String(Math.floor(n) + 0.5)
}

export function validateFloorNumber(floorKind, floorNumber) {
  const kind = normalizeFloorKind(floorKind)
  const raw = floorNumber === '' || floorNumber == null ? NaN : Number(floorNumber)

  switch (kind) {
    case FLOOR_KIND.RAZINA_ZEMLJE:
      return raw === 0 ? null : 'Razina zemlje je uvijek 0.'
    case FLOOR_KIND.ISPOD_ZEMLJE:
      if (!Number.isInteger(raw) || raw >= 0) {
        return 'Unesi negativan cijeli broj (npr. -1, -2).'
      }
      return null
    case FLOOR_KIND.MEDUKAT:
      if (Number.isNaN(raw) || raw < 0.5 || (raw * 10) % 10 !== 5) {
        return 'Međukat mora biti 0.5, 1.5, 2.5…'
      }
      return null
    case FLOOR_KIND.KAT:
      if (!Number.isInteger(raw) || raw < 1) {
        return 'Broj kata mora biti cijeli broj 1 ili više.'
      }
      return null
    case FLOOR_KIND.POTKROVLJE:
      if (!Number.isInteger(raw) || raw < 1) {
        return 'Kat potkrovlja mora biti pozitivan cijeli broj.'
      }
      return null
    default:
      return null
  }
}

export function parseFloorNumber(floorKind, floorNumber) {
  const kind = normalizeFloorKind(floorKind)
  if (kind === FLOOR_KIND.RAZINA_ZEMLJE) return 0
  const n = Number(floorNumber)
  return Number.isNaN(n) ? null : n
}

export const CROATIAN_COUNTIES = [
  'Grad Zagreb',
  'Zagrebačka',
  'Krapinsko-zagorska',
  'Sisačko-moslavačka',
  'Karlovačka',
  'Varaždinska',
  'Koprivničko-križevačka',
  'Bjelovarsko-bilogorska',
  'Primorsko-goranska',
  'Ličko-senjska',
  'Virovitičko-podravska',
  'Požeško-slavonska',
  'Brodsko-posavska',
  'Zadarska',
  'Osječko-baranjska',
  'Šibensko-kninjska',
  'Vukovarsko-srijemska',
  'Splitsko-dalmatinska',
  'Istarska',
  'Dubrovačko-neretvanska',
  'Međimurska',
]

/** Orijentacija — smjer + karakter svjetla */
export const STAN_ORIENTATIONS = [
  { id: 'sjever', label: 'Sjever', hint: 'Hladniji prostor, manje izravnog sunca' },
  { id: 'sjeveroistok', label: 'Sjeveroistok', hint: 'Jutarnje sunce, svijetlo u ranim satima' },
  { id: 'istok', label: 'Istok', hint: 'Sunčan ujutro — idealno za spavaću' },
  { id: 'jugoistok', label: 'Jugoistok', hint: 'Toplo jutro i rano popodne' },
  { id: 'jug', label: 'Jug', hint: 'Najsunčaniji — svijetlo cijeli dan' },
  { id: 'jugozapad', label: 'Jugozapad', hint: 'Popodnevno i večernje sunce' },
  { id: 'zapad', label: 'Zapad', hint: 'Zlatni sat — sunce zalazi u dnevnoj' },
  { id: 'sjeverozapad', label: 'Sjeverozapad', hint: 'Blago popodnevno osvjetljenje' },
]

export function getOrientationLabel(orientationId) {
  return STAN_ORIENTATIONS.find((o) => o.id === orientationId)?.label ?? orientationId
}

export function formatFloor(floorKind, floorNumber) {
  const kind = normalizeFloorKind(floorKind)
  switch (kind) {
    case FLOOR_KIND.ISPOD_ZEMLJE:
      return floorNumber != null && floorNumber < 0
        ? `${floorNumber}. kat (ispod zemlje)`
        : 'Ispod zemlje'
    case FLOOR_KIND.RAZINA_ZEMLJE:
      return 'U razini zemlje (0)'
    case FLOOR_KIND.MEDUKAT:
      return floorNumber != null ? `Međukat ${floorNumber}` : 'U međukatu'
    case FLOOR_KIND.KAT:
      return floorNumber != null ? `${floorNumber}. kat` : 'Na katu'
    case FLOOR_KIND.POTKROVLJE:
      return floorNumber != null ? `Potkrovje (${floorNumber}. kat)` : 'Dio potkrovja'
    default:
      return FLOOR_KIND_LABELS[kind] ?? '—'
  }
}

export function formatStanLocation(stan) {
  const parts = [stan.address, stan.city, stan.county, stan.country].filter(Boolean)
  return parts.join(', ')
}

export function buildStanDisplayName(stan) {
  const location = [stan.address, stan.city].filter(Boolean).join(', ')
  if (stan.areaSqm) {
    return `Stan ${stan.areaSqm} m² — ${location}`
  }
  return location ? `Stan — ${location}` : 'Stan'
}

export function getObjectTypeLabel(typeId) {
  return typeId === OBJECT_TYPE.STAN ? 'Stan' : typeId
}
