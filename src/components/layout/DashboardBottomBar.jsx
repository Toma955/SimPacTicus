import { NavLink } from 'react-router-dom'
import {
  DASHBOARD_BOTTOM_CENTER,
  isDashboardNavVisible,
} from '../../constants/dashboardNav'
import { useAuth } from '../../context/AuthContext'
import { useUiPreferences } from '../../context/UiPreferencesContext'
import { DashboardNavIcon, LogoutIcon, MoonIcon } from '../icons/DashboardNavIcons'

export default function DashboardBottomBar({ onLogout }) {
  const { user } = useAuth()
  const { darkMode, toggleDarkMode } = useUiPreferences()

  const navItems = DASHBOARD_BOTTOM_CENTER.filter((item) =>
    isDashboardNavVisible(item, user?.role)
  )

  return (
    <div className="public-bottom-bar-wrap">
      <div className="public-bottom-bar public-bottom-bar--dashboard">
        <div className="public-bottom-bar-left dashboard-bottom-bar-left">
          <NavLink
            to="/dashboard/postavke"
            className={({ isActive }) =>
              `public-glass-control public-glass-btn dashboard-user-chip ${isActive ? 'public-glass-btn--active' : ''}`
            }
            title={user?.fullName}
          >
            {user?.fullName}
          </NavLink>
        </div>

        <nav className="public-bottom-bar-center public-bottom-bar-center--dashboard" aria-label="Moduli">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `public-glass-control public-glass-btn public-section-btn dashboard-section-btn dashboard-section-btn--${item.id} ${isActive ? 'dashboard-section-btn--active' : ''}`
              }
              end={item.path.startsWith('/dashboard')}
            >
              <DashboardNavIcon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <nav className="public-bottom-bar-right dashboard-bottom-bar-right" aria-label="Odjava i tema">
          <button
            type="button"
            className="public-glass-control public-glass-btn dashboard-logout-btn"
            onClick={onLogout}
            aria-label="Odjava"
            title="Odjava"
          >
            <LogoutIcon />
          </button>
          <button
            type="button"
            className="public-glass-control public-glass-btn public-theme-toggle"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Uključi svijetlu temu' : 'Uključi tamnu temu'}
            aria-pressed={darkMode}
          >
            <MoonIcon />
          </button>
        </nav>
      </div>
    </div>
  )
}
