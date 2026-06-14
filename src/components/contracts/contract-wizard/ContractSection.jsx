import { CONTRACT_SECTIONS } from '../../../constants/contractWizard'

export default function ContractSection({ section, children }) {
  return (
    <section
      className="stan-section contract-section"
      id={`contract-section-${section.id}`}
      aria-labelledby={`contract-section-title-${section.id}`}
    >
      <header className="stan-section-header">
        <div className="stan-section-header-top">
          <p className="stan-section-kicker">
            Sekcija {section.id} / {CONTRACT_SECTIONS.length}
          </p>
        </div>
        <h4 id={`contract-section-title-${section.id}`}>{section.title}</h4>
        <p className="muted stan-section-subtitle">{section.subtitle}</p>
      </header>
      <div className="stan-section-body">{children}</div>
    </section>
  )
}
