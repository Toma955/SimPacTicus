import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import LandingPanelsView from './LandingPanelsView'

export default function InfoPage() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) return null
  if (isAuthenticated) return <Navigate to="/dashboard/info" replace />

  return <LandingPanelsView />
}
