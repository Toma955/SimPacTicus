import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../constants/roles'
import { getDashboardPageId } from '../../constants/dashboardNav'
import { LandlordObjectsProvider } from '../../context/LandlordObjectsContext'
import { FinancePeriodProvider } from '../../context/FinancePeriodContext'
import TermsAcceptanceGate from '../legal/TermsAcceptanceGate'
import DashboardBottomBar from './DashboardBottomBar'
import DashboardBrandAnchor from './DashboardBrandAnchor'

function DashboardMain() {
  return (
    <main className="app-main app-main--dashboard">
      <Outlet />
    </main>
  )
}

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const location = useLocation()
  const isLandlord = user?.role === ROLES.IZNAJMLJIVAC
  const roleClass = user?.role ? `app-shell--role-${user.role}` : ''
  const pageId = getDashboardPageId(location.pathname)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <FinancePeriodProvider>
      <div
        className={`app-shell app-shell--dashboard ${roleClass} dashboard-page--${pageId}`.trim()}
      >
        <DashboardBrandAnchor pageId={pageId} />

        {isLandlord ? (
          <LandlordObjectsProvider>
            <TermsAcceptanceGate>
              <DashboardMain />
            </TermsAcceptanceGate>
          </LandlordObjectsProvider>
        ) : (
          <TermsAcceptanceGate>
            <DashboardMain />
          </TermsAcceptanceGate>
        )}

        <footer className="public-footer dashboard-footer">
          <DashboardBottomBar onLogout={handleLogout} />
        </footer>
      </div>
    </FinancePeriodProvider>
  )
}
