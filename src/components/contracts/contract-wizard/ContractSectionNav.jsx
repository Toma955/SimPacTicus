import { CONTRACT_SECTIONS } from '../../../constants/contractWizard'

export default function ContractSectionNav({
  activeSection,
  maxUnlockedSection,
  onSelect,
}) {
  return (
    <nav className="stan-section-nav contract-section-nav" aria-label="Sekcije ugovora">
      <p className="stan-section-nav-title">{CONTRACT_SECTIONS.length} sekcija</p>
      <ol className="stan-section-nav-list">
        {CONTRACT_SECTIONS.map((section) => {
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
                  <span className="stan-section-nav-label">{section.title}</span>
                  <span className="stan-section-nav-sub muted">{section.subtitle}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
