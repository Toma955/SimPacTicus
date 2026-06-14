import { useContracts } from '../../hooks/useContracts'

const CHANNELS = [
  { id: 'messages', label: 'Poruke', desc: 'Tekstualna komunikacija s drugom stranom' },
  { id: 'calls', label: 'Pozivi', desc: 'Glasovni i video pozivi (snimka se arhivira)' },
  { id: 'notifications', label: 'Obavijesti', desc: 'Podsjetnici, rokovi i statusi' },
]

export default function KomunikacijaPage() {
  const { hasActive, loading } = useContracts()

  return (
    <section className="dashboard-page">
      <h1 className="sr-only">Komunikacija</h1>

      {!loading && !hasActive && (
        <div className="page-alert page-alert--info">
          Komunikacija je dostupna tek uz aktivan ugovor.
        </div>
      )}

      <div className="module-grid">
        {CHANNELS.map((ch) => (
          <article key={ch.id} className="module-card">
            <h3>{ch.label}</h3>
            <p className="muted">{ch.desc}</p>
            <span className="badge-soon-inline">Uskoro</span>
          </article>
        ))}
      </div>
    </section>
  )
}
