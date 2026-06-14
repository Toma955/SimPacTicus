export const METER_ICON_SRC = {
  struja: '/smart-meter.png',
  voda: '/water-meter.png',
}

export const METER_ICON_ALT = {
  struja: 'Brojilo struje',
  voda: 'Brojilo vode',
}

export function getMeterIconSrc(type) {
  return METER_ICON_SRC[type] ?? null
}

export function hasMeterIcon(type) {
  return type in METER_ICON_SRC
}

export function getMeterIconAlt(type) {
  return METER_ICON_ALT[type] ?? 'Mjerilo'
}
