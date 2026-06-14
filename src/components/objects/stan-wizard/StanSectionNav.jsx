import { STAN_SECTIONS, getStanSection7Meta } from '../../../constants/stanWizard'

export default function StanSectionNav({
  activeSection,
  maxUnlockedSection,
  onSelect,
  locationType,
}) {
  return (
    <nav className="stan-section-nav" aria-label="Sekcije registracije stana">
      <p className="stan-section-nav-title">9 sekcija</p>
      <ol className="stan-section-nav-list">
        {STAN_SECTIONS.map((section) => {
          const displaySection =
            section.id === 7 ? getStanSection7Meta(locationType) : section
          const isActive = section.id === activeSection
          const isDone = section.id < activeSection
          const isUnlocked = section.id <= maxUnlockedSection
          const isLocked = !isUnlocked

          return (
            <li key={section.id}>
              <button
                type="button"
                className={`stan-section-nav-item ${isActive ? 'stan-section-nav-item--active' : ''} ${isDone ? 'stan-section-nav-item--done' : ''} ${isLocked ? 'stan-section-nav-item--locked' : ''}`}
                onClick={() => isUnlocked && onSelect(section.id)}
                disabled={isLocked}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="stan-section-nav-num">{section.id}</span>
                <span className="stan-section-nav-text">
                  <span className="stan-section-nav-label">{displaySection.title}</span>
                  <span className="stan-section-nav-sub muted">{displaySection.subtitle}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
