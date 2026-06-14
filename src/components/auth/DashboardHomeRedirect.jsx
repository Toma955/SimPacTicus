import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getDefaultDashboardPath } from '../../constants/dashboardNav'

export default function DashboardHomeRedirect() {
  const { user } = useAuth()
  return <Navigate to={getDefaultDashboardPath(user?.role)} replace />
}
