function renderParagraphs(paragraphs = []) {
  return paragraphs.filter(Boolean).map((text, index) => (
    <p key={`p-${index}`} className="contract-template-paragraph">
      {text}
    </p>
  ))
}

function renderItems(items = []) {
  if (!items.length) return null
  return (
    <ul className="contract-template-list">
      {items.map((item, index) => (
        <li key={`item-${index}`}>{item}</li>
      ))}
    </ul>
  )
}

function formatSubsectionTitle(subsection) {
  if (subsection.number != null && subsection.number !== '' && subsection.title) {
    return `${subsection.number} · ${subsection.title}`
  }
  if (subsection.title) return subsection.title
  if (subsection.number != null && subsection.number !== '') return String(subsection.number)
  return null
}

function renderSubsections(subsections = [], depth = 0) {
  if (!subsections.length) return null

  return (
    <div className={`contract-template-subsections ${depth > 0 ? 'contract-template-subsections--nested' : ''}`}>
      {subsections.map((subsection) => {
        const title = formatSubsectionTitle(subsection)
        return (
          <section key={subsection.id || `${subsection.number}-${depth}`} className="contract-template-subsection">
            {title && <h4 className="contract-template-subsection-title">{title}</h4>}
            {renderParagraphs(subsection.paragraphs)}
            {renderItems(subsection.items)}
            {renderSubsections(subsection.subsections, depth + 1)}
          </section>
        )
      })}
    </div>
  )
}

function formatArticleTitle(article) {
  if (article.number == null) return article.title
  return `Članak ${article.number}. ${article.title}`
}

export default function ContractTemplateDocument({ template }) {
  if (!template) return null

  return (
    <article className="contract-template-document">
      <header className="contract-template-document-head">
        <h3>{template.title}</h3>
        {template.subtitle && <p className="muted contract-template-draft">{template.subtitle}</p>}
        <p className="contract-template-meta muted">
          {template.version && `Verzija ${template.version}`}
          {template.status === 'draft' && ' · NACRT'}
          {template.effectiveDate && ` · Na snazi od ${template.effectiveDate}`}
        </p>
      </header>

      <div className="contract-template-articles">
        {template.articles?.map((article) => (
          <section key={article.id || article.number} className="contract-template-article">
            <h3 className="contract-template-article-title">{formatArticleTitle(article)}</h3>
            {renderParagraphs(article.paragraphs)}
            {renderItems(article.items)}
            {renderSubsections(article.subsections)}
          </section>
        ))}
      </div>
    </article>
  )
}
