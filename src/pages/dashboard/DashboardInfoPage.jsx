import { Link } from 'react-router-dom'
import { platformInfoContent } from '../../content/platformInfo'

export default function DashboardInfoPage() {
  const { eyebrow, title, lead, intro, highlights, sections } = platformInfoContent

  return (
    <section className="dashboard-page platform-info-page">
      <h1 className="sr-only">{title}</h1>

      <article className="panel platform-info-hero">
        <p className="platform-info-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="platform-info-lead">{lead}</p>
        <p className="platform-info-intro">{intro}</p>
        {highlights?.length > 0 && (
          <ul className="platform-info-highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </article>

      <div className="platform-info-sections">
        {sections.map((section) => (
          <article key={section.id} className="panel">
            <h3>{section.title}</h3>
            <p className="muted">{section.text}</p>
          </article>
        ))}
      </div>

      <article className="panel panel-accent platform-info-links">
        <h3>Pravni dokumenti</h3>
        <p className="muted">
          Ugovor o korištenju platforme obvezan je za vlasnike, stanojmoprimce i agencije.
        </p>
        <Link to="/dashboard/dokumenti?tab=ugovori&platform=1" className="btn btn-ghost btn-sm">
          Ugovor o korištenju platforme
        </Link>
      </article>
    </section>
  )
}
