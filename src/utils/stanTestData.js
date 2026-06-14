import { FLOOR_KIND, STAN_ORIENTATIONS } from '../constants/objects'
import {
  ENERGY_CLASSES,
  EQUIPMENT_OPTIONS,
  HEATING_TYPES,
  HOUSE_RULES_TYPE,
  METER_TYPES,
  OWNERSHIP_TYPES,
  ROOM_TYPES,
  ROOM_TYPE,
  STAN_LAYOUT_TYPE,
  STAN_LOCATION_TYPE,
  ELEVATOR_TYPE,
  WINDOW_TYPES,
  createEmptyEquipmentItem,
  createEquipmentItemId,
  getInitialStanForm,
  isRenovationQuestionRequired,
  syncRoomDetails,
} from '../constants/stanWizard'

const STREETS = [
  'Ilica',
  'Vukovarska',
  'Savska cesta',
  'Maksimirska',
  'Heinzelova',
  'Vlaška',
  'Frankopanska',
  'Radnička cesta',
]

const CITIES = [
  { city: 'Zagreb', county: 'Grad Zagreb' },
  { city: 'Split', county: 'Splitsko-dalmatinska' },
  { city: 'Rijeka', county: 'Primorsko-goranska' },
  { city: 'Osijek', county: 'Osječko-baranjska' },
]

const MANAGERS = [
  'Upravitelj d.o.o.',
  'Zgrada servis',
  'Dom upravitelj',
  'Pro upravljanje',
]

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randBool(chance = 0.5) {
  return Math.random() < chance
}

function mockFile(name, mimeType = 'application/pdf') {
  return {
    name,
    size: randInt(50_000, 900_000),
    mimeType,
    uploadedAt: new Date().toISOString(),
  }
}

function generateValidOib() {
  const digits = Array.from({ length: 10 }, () => randInt(0, 9))
  let a = 10
  for (let i = 0; i < 10; i++) {
    a = (a + digits[i]) % 10
    if (a === 0) a = 10
    a = (a * 2) % 11
  }
  let control = 11 - a
  if (control === 10) control = 0
  return digits.join('') + control
}

function randomFloor() {
  const kinds = [
    FLOOR_KIND.KAT,
    FLOOR_KIND.MEDUKAT,
    FLOOR_KIND.RAZINA_ZEMLJE,
    FLOOR_KIND.POTKROVLJE,
    FLOOR_KIND.ISPOD_ZEMLJE,
  ]
  const floorKind = pick(kinds)
  switch (floorKind) {
    case FLOOR_KIND.ISPOD_ZEMLJE:
      return { floorKind, floorNumber: String(-randInt(1, 2)) }
    case FLOOR_KIND.RAZINA_ZEMLJE:
      return { floorKind, floorNumber: '0' }
    case FLOOR_KIND.MEDUKAT:
      return { floorKind, floorNumber: String(randInt(1, 8) + 0.5) }
    case FLOOR_KIND.POTKROVLJE:
      return { floorKind, floorNumber: String(randInt(5, 12)) }
    default:
      return { floorKind, floorNumber: String(randInt(1, 10)) }
  }
}

function randomRoomDetails(count) {
  const pool = ROOM_TYPES.filter((t) => t.id !== ROOM_TYPE.DRUGO)
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  return syncRoomDetails([], count).map((room, i) => ({
    ...room,
    type: shuffled[i % shuffled.length].id,
    note: randBool(0.3) ? `Test napomena ${i + 1}` : '',
    photo: randBool(0.4)
      ? mockFile(`prostorija-${i + 1}.jpg`, 'image/jpeg')
      : null,
  }))
}

function randomMeters() {
  const count = randInt(2, 4)
  const types = [...METER_TYPES].sort(() => Math.random() - 0.5).slice(0, count)
  return types.map((type) => ({
    type: type.id,
    serial: `${randInt(100000, 999999)}${String.fromCharCode(65 + randInt(0, 25))}`,
    location: pick(['Ulaz', 'Kuhinja', 'Ostava', 'Tlocrtni razvod']),
    isShared:
      (type.id === 'struja' || type.id === 'voda') && randBool(0.35),
  }))
}

function randomEquipment() {
  const count = randInt(2, 5)
  const options = [...EQUIPMENT_OPTIONS].sort(() => Math.random() - 0.5).slice(0, count)
  return options.map((option) => {
    const hasWarranty = randBool(0.4)
    return {
      ...createEmptyEquipmentItem(),
      id: createEquipmentItemId(),
      type: option.id,
      hasWarranty,
      warrantyDocument: hasWarranty
        ? mockFile(`garancija-${option.id}.pdf`)
        : null,
    }
  })
}

/** Popuni cijeli wizard nasumičnim, ali validnim test podacima. */
export function generateRandomStanForm() {
  const base = getInitialStanForm()
  const location = pick(CITIES)
  const street = pick(STREETS)
  const houseNo = randInt(1, 120)
  const locationType = randBool(0.7)
    ? STAN_LOCATION_TYPE.ZGRADA
    : STAN_LOCATION_TYPE.OBITELJSKA_KUCA
  const roomCount = randInt(3, 5)
  const bedroomCount = Math.min(randInt(1, 2), roomCount - 1)
  const yearBuilt = pick([2018, 2019, 2005, 1998, 1985])
  const needsRenovation = isRenovationQuestionRequired(yearBuilt)
  const floor = randomFloor()
  const stanLayoutType = pick([
    STAN_LAYOUT_TYPE.JEDNOSOBAN,
    STAN_LAYOUT_TYPE.VISOSOBAN,
    STAN_LAYOUT_TYPE.GARSONJERA,
  ])
  const hasElevator = locationType === STAN_LOCATION_TYPE.ZGRADA && randBool(0.75)
  const hasMajorRenovation = needsRenovation && randBool(0.6)
  const currentYear = new Date().getFullYear()
  const lastRenovationYear = hasMajorRenovation
    ? String(randInt(Math.min(yearBuilt + 1, 2010), currentYear))
    : ''

  return {
    ...base,
    address: `${street} ${houseNo}`,
    city: location.city,
    county: location.county,
    cadastralMunicipality: pick(['CENTAR', 'MAKSIMIR', 'TRNJE', 'DONJI GRAD']),
    cadastralParcel: `${randInt(100, 9999)}/${randInt(1, 20)}`,
    cadastralSubEntry: randBool(0.3) ? String.fromCharCode(65 + randInt(0, 3)) : '',
    cadastralUnitNumber: String(randInt(1, 48)),
    landRegistryEntry: String(randInt(1000, 99999)),
    ownershipType: pick(OWNERSHIP_TYPES).id,
    ownershipNote: randBool(0.3) ? 'Test vlasništvo — pilot podaci' : '',
    ownershipDocument: mockFile('vlasnicki-list-test.pdf'),
    floorPlanDocument: randBool(0.6) ? mockFile('nacrt-stana-test.pdf') : null,
    locationType,
    inBuilding: locationType === STAN_LOCATION_TYPE.ZGRADA,
    ...floor,
    areaSqm: String(randInt(35, 95)),
    stanLayoutType,
    roomCount: String(roomCount),
    balconyCount: String(randInt(0, 2)),
    terraceCount: String(randInt(0, 1)),
    hasCourtyard: randBool(0.25),
    hasParkingOrGarage: randBool(0.45),
    hasStorage: randBool(0.5),
    hasExternalRoom: randBool(0.2),
    orientation: pick(STAN_ORIENTATIONS).id,
    yearBuilt: String(yearBuilt),
    hasMajorRenovation,
    lastRenovationYear,
    renovationOver50Percent: hasMajorRenovation,
    heatingType: pick(HEATING_TYPES).id,
    energyClass: pick(ENERGY_CLASSES),
    windowType: pick(WINDOW_TYPES).id,
    hasInternetInstallation: randBool(0.85),
    hasAirConditioning: randBool(0.55),
    hasRadioAntenna: randBool(0.4),
    hasSatelliteAntenna: randBool(0.35),
    hasElevator,
    elevatorType: hasElevator
      ? pick([ELEVATOR_TYPE.OBICNI, ELEVATOR_TYPE.TERETNI, ELEVATOR_TYPE.OBICNI_I_TERETNI])
      : ELEVATOR_TYPE.OBICNI,
    doorSignLabel: `${randInt(1, 48)}${pick(['A', 'B', ''])}`,
    intercomSignLabel: `${randInt(1, 48)}`,
    meters: randomMeters(),
    bedroomCount: String(bedroomCount),
    roomDetails: randomRoomDetails(roomCount),
    roomsDescription: 'Test opis prostorija — automatski generirano za pilot.',
    equipmentItems: randomEquipment(),
    buildingFloors: locationType === STAN_LOCATION_TYPE.ZGRADA ? String(randInt(4, 12)) : '',
    buildingYear:
      locationType === STAN_LOCATION_TYPE.ZGRADA ? String(randInt(1960, 2015)) : '',
    buildingOib: locationType === STAN_LOCATION_TYPE.ZGRADA ? generateValidOib() : '',
    buildingManager:
      locationType === STAN_LOCATION_TYPE.ZGRADA ? pick(MANAGERS) : '',
    houseRulesType: HOUSE_RULES_TYPE.STANDARD,
    houseRulesDocument: null,
  }
}
