import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DEVICE_TYPES, PRELOADER_MIN_MS } from '../theme'
import { detectDeviceType, getDeviceLabel } from '../utils/deviceDetect'

const DeviceContext = createContext(null)

export function DeviceProvider({ children }) {
  const [deviceType, setDeviceType] = useState(() => detectDeviceType())
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const start = Date.now()

    const syncDeviceType = () => setDeviceType(detectDeviceType())
    syncDeviceType()

    const elapsed = Date.now() - start
    const remaining = Math.max(0, PRELOADER_MIN_MS - elapsed)
    const timer = window.setTimeout(() => setIsReady(true), remaining)

    window.addEventListener('resize', syncDeviceType)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', syncDeviceType)
    }
  }, [])

  const value = useMemo(
    () => ({
      deviceType,
      deviceLabel: getDeviceLabel(deviceType),
      isReady,
      isMobile: deviceType === DEVICE_TYPES.MOBILE,
      isTablet: deviceType === DEVICE_TYPES.TABLET,
      isDesktop: deviceType === DEVICE_TYPES.DESKTOP,
    }),
    [deviceType, isReady]
  )

  return <DeviceContext.Provider value={value}>{children}</DeviceContext.Provider>
}

export function useDevice() {
  const ctx = useContext(DeviceContext)
  if (!ctx) throw new Error('useDevice mora biti unutar DeviceProvider')
  return ctx
}
