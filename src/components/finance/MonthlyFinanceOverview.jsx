import { useMemo, useState } from 'react'
import {
  MONTH_STATUS,
  MONTH_STATUS_LABELS,
  FINANCE_CATEGORIES,
  FINANCE_CATEGORY_META,
} from '../../constants/finance'
import { hasMeterIcon } from '../../constants/meterIcons'
import MeterIcon from '../meters/MeterIcon'

function formatMoney(amount) {
  return new Intl.NumberFormat('hr-HR', { style: 'currency', currency: 'EUR' }).format(amount)
}

/** Mjesečne stavke — bez pologa (jednokratna uplata) */
function getMonthlyLineItems(activeItems) {
  return activeItems
    .filter((item) => item.category !== FINANCE_CATEGORIES.POLOG)
    .map((item) => ({
      label: FINANCE_CATEGORY_META[item.category]?.label ?? item.label,
      category: item.category,
    }))
}

export default function MonthlyFinanceOverview({ months, defaultMonthKey, activeItems = [] }) {
  const [selectedKey, setSelectedKey] = useState(defaultMonthKey)

  const selected = useMemo(
    () => months.find((m) => m.key === selectedKey) ?? months[0],
    [months, selectedKey]
  )

  const monthlyLineItems = useMemo(() => getMonthlyLineItems(activeItems), [activeItems])

  if (!selected) return null

  const isOk = selected.status === MONTH_STATUS.OK && selected.totalDue === 0

  return (
    <section className="monthly-finance">
      <div className="monthly-finance-picker">
        <label htmlFor="finance-month-select">
          <span className="monthly-finance-picker-label">Mjesec</span>
          <select
            id="finance-month-select"
            className="monthly-finance-select"
            value={selectedKey}
            onChange={(e) => setSelectedKey(e.target.value)}
          >
            {months.map((m) => (
              <option key={m.key} value={m.key}>
                {m.label}
                {m.isCurrent ? ' · trenutni' : ''}
                {m.status === MONTH_STATUS.DEBT && m.totalDue > 0 ? ' · dug' : ''}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div
        className={`monthly-finance-hero ${isOk ? 'monthly-finance-hero--ok' : 'monthly-finance-hero--debt'}`}
        role="status"
        aria-live="polite"
      >
        {isOk ? (
          <>
            <span className="monthly-finance-hero-icon monthly-finance-hero-icon--ok">OK</span>
            <div className="monthly-finance-hero-body">
              <h2>Sve riješeno</h2>
              <p className="monthly-finance-hero-sub">
                {selected.note || 'Nema duga za odabrani mjesec.'}
              </p>
            </div>
          </>
        ) : (
          <>
            <span className="monthly-finance-hero-icon monthly-finance-hero-icon--debt">
              {formatMoney(selected.totalDue)}
            </span>
            <div className="monthly-finance-hero-body">
              <h2>{MONTH_STATUS_LABELS[selected.status]}</h2>
              <p className="monthly-finance-hero-sub">
                Ukupan iznos za uplatu u odabranom razdoblju
              </p>
            </div>
          </>
        )}
      </div>

      {selected.lines.length > 0 && (
        <div className="monthly-finance-table-wrap">
          <table className="monthly-finance-table">
            <thead>
              <tr>
                <th>Stavka</th>
                <th>Iznos</th>
              </tr>
            </thead>
            <tbody>
              {selected.lines.map((line) => (
                <tr key={line.label} className="monthly-finance-table-row--debt">
                  <td>
                    <span className="monthly-finance-line-label">
                      {hasMeterIcon(line.category) && (
                        <MeterIcon type={line.category} className="monthly-finance-line-icon" size={22} />
                      )}
                      {line.label}
                    </span>
                  </td>
                  <td className="monthly-finance-table-amount">{formatMoney(line.amount)}</td>
                </tr>
              ))}
              <tr className="monthly-finance-table-total">
                <td>Ukupno</td>
                <td className="monthly-finance-table-amount">{formatMoney(selected.totalDue)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {isOk && selected.lines.length === 0 && monthlyLineItems.length > 0 && (
        <div className="monthly-finance-table-wrap monthly-finance-table-wrap--ok">
          <table className="monthly-finance-table">
            <thead>
              <tr>
                <th>Stavka</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {monthlyLineItems.map((line) => (
                <tr key={line.label}>
                  <td>
                    <span className="monthly-finance-line-label">
                      {hasMeterIcon(line.category) && (
                        <MeterIcon type={line.category} className="monthly-finance-line-icon" size={22} />
                      )}
                      {line.label}
                    </span>
                  </td>
                  <td className="monthly-finance-table-ok">Plaćeno / nema obveze</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
