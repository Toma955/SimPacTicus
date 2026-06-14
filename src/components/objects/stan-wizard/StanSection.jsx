import { STAN_SECTIONS } from '../../../constants/stanWizard'

export default function StanSection({ section, children }) {
  return (
    <section
      className="stan-section"
      id={`stan-section-${section.id}`}
      aria-labelledby={`stan-section-title-${section.id}`}
    >
      <header className="stan-section-header">
        <div className="stan-section-header-top">
          <p className="stan-section-kicker">
            Sekcija {section.id} / {STAN_SECTIONS.length}
          </p>
          {section.optional && <span className="stan-section-optional">Opcionalno</span>}
        </div>
        <h4 id={`stan-section-title-${section.id}`}>{section.title}</h4>
        <p className="muted stan-section-subtitle">{section.subtitle}</p>
      </header>
      <div className="stan-section-body">{children}</div>
    </section>
  )
}
