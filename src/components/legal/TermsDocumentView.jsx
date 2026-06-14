export default function TermsDocumentView({ terms, compact = false }) {
  if (!terms) return null

  return (
    <article className={`terms-document ${compact ? 'terms-document--compact' : ''}`}>
      <header className="terms-document-header">
        <h2>{terms.title}</h2>
        {terms.subtitle && <p className="muted">{terms.subtitle}</p>}
        <p className="terms-document-meta muted">
          Verzija {terms.version} · na snazi od{' '}
          {new Date(terms.effectiveDate).toLocaleDateString('hr-HR')}
        </p>
      </header>

      <div className="terms-document-body">
        {terms.sections.map((section) => (
          <section key={section.id} className="terms-section">
            <h3>{section.title}</h3>
            {section.paragraphs.map((paragraph, index) => (
              <p key={`${section.id}-${index}`}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  )
}
