import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { LANGUAGES } from '../../constants/languages'
import { LANDING_SECTIONS } from '../../constants/landingSections'
import { useLandingPanels } from '../../context/LandingPanelContext'
import { useUiPreferences } from '../../context/UiPreferencesContext'

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HomeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m4 11 8-7 8 7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function PublicBottomBar() {
  const { language, setLanguage, darkMode, toggleDarkMode } = useUiPreferences()
  const landingPanels = useLandingPanels()
  const location = useLocation()
  const navigate = useNavigate()

  const fallbackPanelId = location.hash.replace('#', '') || 'home'
  const activePanelId = landingPanels?.activePanelId ?? fallbackPanelId

  const handleSectionClick = (sectionId) => {
    if (location.pathname !== '/info') {
      navigate(`/info#${sectionId}`)
      return
    }

    landingPanels?.scrollToPanel(sectionId)
  }

  return (
    <div className="public-bottom-bar-wrap">
      <div className="public-bottom-bar">
        <div className="public-bottom-bar-left">
          <label className="public-lang-select">
            <span className="sr-only">Izbor jezika</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Izbor jezika"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="public-glass-control public-glass-btn public-theme-toggle"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Uključi svijetlu temu' : 'Uključi tamnu temu'}
            aria-pressed={darkMode}
          >
            <MoonIcon />
          </button>
        </div>

        <nav className="public-bottom-bar-center" aria-label="Sekcije">
          {LANDING_SECTIONS.map((section) => {
            const isActive = location.pathname === '/info' && activePanelId === section.id

            return (
              <button
                key={section.id}
                type="button"
                className={`public-glass-control public-glass-btn public-section-btn public-section-btn--${section.tone} ${isActive ? 'public-glass-btn--active' : ''}`}
                onClick={() => handleSectionClick(section.id)}
                aria-current={isActive ? 'true' : undefined}
              >
                {section.icon === 'home' ? <HomeIcon /> : null}
                <span>{section.label}</span>
              </button>
            )
          })}
        </nav>

        <nav className="public-bottom-bar-right" aria-label="Prijava i registracija">
          <NavLink
            to="/register"
            className={({ isActive }) =>
              `public-glass-control public-glass-btn public-auth-btn public-auth-btn--register ${isActive ? 'public-glass-btn--active' : ''}`
            }
          >
            Registriraj se
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `public-glass-control public-glass-btn public-auth-btn public-auth-btn--login ${isActive ? 'public-glass-btn--active' : ''}`
            }
          >
            Prijavi se
          </NavLink>
        </nav>
      </div>
    </div>
  )
}
