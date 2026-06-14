import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useDevice } from '../../context/DeviceContext'
import { getDefaultDashboardPath } from '../../constants/dashboardNav'
import { PRELOADER_MIN_MS } from '../../theme'
import LandingPreloader from './LandingPreloader'

export default function PreloaderPage() {
  const { isAuthenticated, loading: authLoading, user } = useAuth()
  const { isReady: deviceReady } = useDevice()
  const [exitReady, setExitReady] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setExitReady(true), PRELOADER_MIN_MS)
    return () => window.clearTimeout(timer)
  }, [])

  const isLoading = authLoading || !deviceReady || !exitReady

  if (isLoading) {
    return <LandingPreloader />
  }

  if (isAuthenticated) {
    return <Navigate to={getDefaultDashboardPath(user?.role)} replace />
  }

  return <Navigate to="/info" replace />
}
