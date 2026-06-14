import LandingPanelBrand from './LandingPanelBrand'

export default function LandingPanel({
  id,
  variant,
  eyebrow,
  title,
  description,
  intro,
  highlights = [],
  showBrand = false,
}) {
  return (
    <section
      id={`panel-${id}`}
      data-panel-id={id}
      className={`landing-panel landing-panel--${variant}`}
      aria-labelledby={`landing-panel-title-${id}`}
    >
      <div className="landing-panel-inner">
        {showBrand && <LandingPanelBrand />}

        {eyebrow && <p className="landing-panel-eyebrow">{eyebrow}</p>}
        <h1 id={`landing-panel-title-${id}`} className="landing-panel-title">
          {title}
        </h1>
        <p className="landing-panel-description">{description}</p>

        {intro && <p className="landing-panel-intro">{intro}</p>}

        {highlights.length > 0 && (
          <ul className="landing-panel-highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
