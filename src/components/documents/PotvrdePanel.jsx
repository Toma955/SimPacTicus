function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('hr-HR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const STATUS_LABELS = {
  potpisano: 'Potpisano',
  na_cekanju: 'Na čekanju',
  draft: 'Nacrt',
}

export default function PotvrdePanel({ items }) {
  if (!items?.length) {
    return (
      <div className="contracts-empty">
        <p className="muted">Nema potvrda za prikaz.</p>
      </div>
    )
  }

  return (
    <ul className="doc-list">
      {items.map((item) => (
        <li key={item.id} className="doc-list-item">
          <div className="doc-list-main">
            <h3>{item.title}</h3>
            <p className="muted">{formatDate(item.date)}</p>
          </div>
          <span
            className={`doc-badge ${item.status === 'potpisano' ? 'doc-badge--ok' : 'doc-badge--pending'}`}
          >
            {STATUS_LABELS[item.status] || item.status}
          </span>
        </li>
      ))}
    </ul>
  )
}
