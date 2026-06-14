import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getDefaultDashboardPath } from '../../constants/dashboardNav'

export default function RoleDashboardGate({ allowedRoles, children }) {
  const { user } = useAuth()

  if (allowedRoles?.length && !allowedRoles.includes(user?.role)) {
    return <Navigate to={getDefaultDashboardPath(user?.role)} replace />
  }

  return children
}
