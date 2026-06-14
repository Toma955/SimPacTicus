function formatMoney(amount) {
  return new Intl.NumberFormat('hr-HR', { style: 'currency', currency: 'EUR' }).format(amount)
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('hr-HR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function RacuniPanel({ items }) {
  if (!items?.length) {
    return (
      <div className="contracts-empty">
        <p className="muted">Nema računa za prikaz.</p>
      </div>
    )
  }

  return (
    <ul className="doc-list">
      {items.map((item) => (
        <li key={item.id} className="doc-list-item">
          <div className="doc-list-main">
            <h3>{item.title}</h3>
            <p className="muted">
              {item.period} · učitano {formatDate(item.uploadedAt)}
            </p>
          </div>
          <div className="doc-list-side">
            <span className="doc-list-amount">{formatMoney(item.amount)}</span>
            <span
              className={`doc-badge ${item.status === 'placeno' ? 'doc-badge--ok' : 'doc-badge--debt'}`}
            >
              {item.status === 'placeno' ? 'Plaćeno' : 'Neplaćeno'}
            </span>
          </div>
        </li>
      ))}
    </ul>
  )
}
