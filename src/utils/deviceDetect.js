import { BREAKPOINTS, DEVICE_TYPES } from '../theme'

export const DEVICE_LABELS = {
  [DEVICE_TYPES.MOBILE]: 'mobilni uređaj',
  [DEVICE_TYPES.TABLET]: 'tablet',
  [DEVICE_TYPES.DESKTOP]: 'desktop ekran',
}

export function detectDeviceType() {
  if (typeof window === 'undefined') return DEVICE_TYPES.DESKTOP

  const width = window.innerWidth

  if (width <= BREAKPOINTS.mobile) {
    return DEVICE_TYPES.MOBILE
  }

  if (width <= BREAKPOINTS.tablet) {
    return DEVICE_TYPES.TABLET
  }

  return DEVICE_TYPES.DESKTOP
}

export function getDeviceLabel(deviceType) {
  return DEVICE_LABELS[deviceType] ?? DEVICE_LABELS[DEVICE_TYPES.DESKTOP]
}
