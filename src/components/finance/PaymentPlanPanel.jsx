import {
  AMOUNT_TYPE_LABELS,
  PAYMENT_SCHEDULE_LABELS,
  PLAN_DURATION,
} from '../../constants/finance'

function formatMoney(amount) {
  if (amount == null) return '—'
  return new Intl.NumberFormat('hr-HR', { style: 'currency', currency: 'EUR' }).format(amount)
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('hr-HR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function PaymentPlanPanel({ plan }) {
  if (!plan) return null

  return (
    <article className="payment-plan-panel">
      <header className="payment-plan-header">
        <h2>Plan otplate</h2>
        <p className="muted">
          Trajanje od {PLAN_DURATION.MIN_WEEKS} tjedna do {PLAN_DURATION.MAX_YEARS} godina — kreira
          se uz ugovor.
        </p>
      </header>

      <dl className="plan-meta-grid">
        <div>
          <dt>Trajanje</dt>
          <dd>{plan.durationLabel}</dd>
        </div>
        <div>
          <dt>Razdoblje</dt>
          <dd>
            {formatDate(plan.startsAt)} — {formatDate(plan.endsAt)}
          </dd>
        </div>
        <div>
          <dt>Tip iznosa</dt>
          <dd>{AMOUNT_TYPE_LABELS[plan.amountType]}</dd>
        </div>
        <div>
          <dt>Raspored</dt>
          <dd>{PAYMENT_SCHEDULE_LABELS[plan.schedule]}</dd>
        </div>
        {plan.optionalTotalAtEnd != null && (
          <div>
            <dt>Ukupni trošak (opcionalno)</dt>
            <dd>{formatMoney(plan.optionalTotalAtEnd)}</dd>
          </div>
        )}
      </dl>
    </article>
  )
}
