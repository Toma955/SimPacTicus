import {
  FINANCE_YEAR_MONTH_LABELS,
  FINANCE_YEAR_TABLE_COLUMNS,
} from '../../constants/finance'

function formatMoney(amount) {
  return new Intl.NumberFormat('hr-HR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount ?? 0)
}

function getCellAmount(values, columnId, monthIndex) {
  return values?.[monthIndex]?.[columnId] ?? 0
}

export default function YearlyFinanceTable({ values = null }) {
  return (
    <section className="finance-year-table-section" aria-label="Financijski pregled po mjesecima">
      <div className="finance-year-table-wrap">
        <table className="finance-year-table">
          <thead>
            <tr>
              <th scope="col" className="finance-year-table-month-col">
                Mjesec
              </th>
              {FINANCE_YEAR_TABLE_COLUMNS.map((column) => (
                <th key={column.id} scope="col">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FINANCE_YEAR_MONTH_LABELS.map((monthLabel, monthIndex) => (
              <tr key={monthLabel}>
                <th scope="row" className="finance-year-table-month-col">
                  {monthLabel}
                </th>
                {FINANCE_YEAR_TABLE_COLUMNS.map((column) => (
                  <td key={column.id} className="finance-year-table-amount">
                    {formatMoney(getCellAmount(values, column.id, monthIndex))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
