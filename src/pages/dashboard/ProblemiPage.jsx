import { useContracts } from '../../hooks/useContracts'

const ISSUE_TYPES = [
  {
    id: 'zahtjev',
    label: 'Zahtjev',
    desc: 'Popravak, održavanje, upit stanodavcu ili stanaru',
  },
  {
    id: 'kvar',
    label: 'Kvar',
    desc: 'Hitna situacija — voda, struja, grijanje, sigurnost',
  },
  {
    id: 'spor',
    label: 'Spor / situacija',
    desc: 'Nesuglasica oko jamčevine, stanja ili obveza — eskalacija mediatoru',
  },
]

export default function ProblemiPage() {
  const { hasActive, loading } = useContracts()

  return (
    <section className="dashboard-page">
      <h1 className="sr-only">Problemi i situacije</h1>

      {!loading && !hasActive && (
        <div className="page-alert page-alert--info">
          Zahtjevi i prijave problema vezani su uz aktivan ugovor.
        </div>
      )}

      <div className="module-grid">
        {ISSUE_TYPES.map((item) => (
          <article key={item.id} className="module-card module-card--alert">
            <h3>{item.label}</h3>
            <p className="muted">{item.desc}</p>
            <button type="button" className="btn btn-outline btn-sm" disabled>
              Kreiraj — uskoro
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
