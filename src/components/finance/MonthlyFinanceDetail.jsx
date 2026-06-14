import {
  FINANCE_MONTHLY_VIEW_ITEMS,
  FINANCE_PAYMENT_STATUS,
  FINANCE_PAYMENT_STATUS_LABELS,
  FINANCE_YEAR_MONTH_LABELS,
  formatPaymentDueCountdown,
  getFinanceReportYear,
} from '../../constants/finance'
import FinanceCategoryIcon from '../icons/FinanceCategoryIcon'
import MeterIcon from '../meters/MeterIcon'

function formatMoney(amount) {
  return new Intl.NumberFormat('hr-HR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount ?? 0)
}

function FinanceRentPill({ item, monthIndex }) {
  const dueDay = item.paymentDueDay ?? 15
  const status = FINANCE_PAYMENT_STATUS.UNPAID

  return (
    <article className="finance-rent-pill">
      <div className="finance-rent-pill-top">
        <span className="finance-rent-pill-label">{item.label}</span>
        <span className="finance-rent-pill-amount">{formatMoney(0)}</span>
      </div>
      <div className="finance-rent-pill-bottom">
        <span className="finance-rent-pill-status">{FINANCE_PAYMENT_STATUS_LABELS[status]}</span>
        <span className="finance-rent-pill-deadline">
          {formatPaymentDueCountdown(monthIndex, dueDay)}
        </span>
      </div>
    </article>
  )
}

function FinanceMonthCard({ item }) {
  if (item.variant === 'max-tv') {
    return (
      <article className="finance-month-card finance-month-card--max-tv">
        <div className="finance-month-card-head">
          <span className="finance-max-tv-brand">{item.label}</span>
          <span className="finance-month-card-status finance-month-card-status--light">
            {FINANCE_PAYMENT_STATUS_LABELS[FINANCE_PAYMENT_STATUS.UNPAID]}
          </span>
        </div>
        <p className="finance-month-card-amount finance-month-card-amount--light">{formatMoney(0)}</p>
      </article>
    )
  }

  return (
    <article className="finance-month-card">
      <div className="finance-month-card-head">
        <div className="finance-month-card-title-row">
          {item.icon && (
            <FinanceCategoryIcon
              icon={item.icon}
              className="finance-month-card-icon finance-month-card-icon--category"
              size={32}
              label={item.label}
            />
          )}
          {item.meter && <MeterIcon type={item.meter} className="finance-month-card-icon" size={32} />}
          <h3>{item.label}</h3>
        </div>
        <span className="finance-month-card-status">
          {FINANCE_PAYMENT_STATUS_LABELS[FINANCE_PAYMENT_STATUS.UNPAID]}
        </span>
      </div>
      <p className="finance-month-card-amount">{formatMoney(0)}</p>
    </article>
  )
}

export default function MonthlyFinanceDetail({ monthIndex }) {
  const monthLabel = FINANCE_YEAR_MONTH_LABELS[monthIndex]
  const year = getFinanceReportYear()
  const rentItem = FINANCE_MONTHLY_VIEW_ITEMS.find((item) => item.variant === 'rent-pill')
  const otherItems = FINANCE_MONTHLY_VIEW_ITEMS.filter((item) => item.variant !== 'rent-pill')

  return (
    <section
      className="finance-month-detail"
      aria-label={`Financije za ${monthLabel} ${year}.`}
    >
      <p className="sr-only">
        {monthLabel} {year}
      </p>

      {rentItem && <FinanceRentPill item={rentItem} monthIndex={monthIndex} />}

      <div className="finance-month-grid">
        {otherItems.map((item) => (
          <FinanceMonthCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
