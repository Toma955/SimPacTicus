import {
  AMOUNT_TYPE_LABELS,
  FINANCE_CATEGORY_META,
  sortFinanceItems,
} from '../../constants/finance'
import { hasMeterIcon } from '../../constants/meterIcons'
import MeterIcon from '../meters/MeterIcon'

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

function FinanceItemCard({ item }) {
  const meta = FINANCE_CATEGORY_META[item.category]
  const isDisabled = item.enabled === false
  const isRequired = meta?.required
  const showMeterIcon = hasMeterIcon(item.category)

  return (
    <article
      className={`finance-item-card finance-item-card--${isRequired ? 'required' : 'optional'} ${isDisabled ? 'finance-item-card--disabled' : ''}`}
    >
      <header className="finance-item-header">
        <div className="finance-item-title-row">
          {showMeterIcon ? (
            <MeterIcon type={item.category} className="finance-item-meter-icon" size={32} />
          ) : (
            <span className="finance-item-order">{meta?.order}</span>
          )}
          <div>
            <h3>{item.label}</h3>
            <p className="finance-item-type muted">{AMOUNT_TYPE_LABELS[item.amountType]}</p>
          </div>
        </div>
        <div className="finance-item-badges">
          {isRequired ? (
            <span className="finance-badge finance-badge--required">Obavezno</span>
          ) : (
            <span className="finance-badge finance-badge--optional">Opcionalno</span>
          )}
          {isDisabled && <span className="finance-badge finance-badge--disabled">Ukinuto</span>}
          {!isDisabled && item.amount != null && (
            <p className="finance-item-amount">{formatMoney(item.amount)}</p>
          )}
          {!isDisabled && item.amount == null && item.amountType === 'variable' && (
            <span className="finance-status finance-status--pending">Promjenjivo</span>
          )}
        </div>
      </header>

      {meta?.description && <p className="finance-note muted">{meta.description}</p>}
      {item.note && <p className="finance-note">{item.note}</p>}

      {item.meters?.length > 0 && (
        <div className="meters-section">
          <h4>Brojila</h4>
          <ul className="meters-list">
            {item.meters.map((meter) => (
              <li
                key={meter.id}
                className={`meter-row ${meter.active ? 'meter-row--active' : 'meter-row--archived'}`}
              >
                <div className="meter-row-main">
                  {hasMeterIcon(item.category) && (
                    <MeterIcon type={item.category} className="meter-row-icon" size={24} />
                  )}
                  <div>
                    <span className="meter-label">{meter.label}</span>
                    <span className="meter-serial muted">{meter.serial}</span>
                  </div>
                </div>
                <div className="meter-dates muted">
                  {meter.active ? (
                    <>Aktivno od {formatDate(meter.installedAt)}</>
                  ) : (
                    <>
                      {formatDate(meter.installedAt)} — zamijenjeno{' '}
                      {formatDate(meter.replacedAt)}
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!isDisabled && item.splitEnabled && item.splitRules?.length > 0 && (
        <div className="split-section">
          <h4>Podjela među cimerima</h4>
          <p className="split-source muted">{item.splitSource}</p>
          <ul className="split-list">
            {item.splitRules.map((rule) => (
              <li key={rule.name} className="split-row">
                <span className="split-name">{rule.name}</span>
                <span className="split-percent">{rule.percent}%</span>
                <span className="split-amount">{formatMoney(rule.amount)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  )
}

export default function FinanceItemsList({ items }) {
  if (!items?.length) return null

  const sorted = sortFinanceItems(items)

  return (
    <div className="finance-items-list">
      <h2 className="finance-items-list-title">Stavke plana</h2>
      <div className="finance-items-stack">
        {sorted.map((item) => (
          <FinanceItemCard key={item.id ?? item.category} item={item} />
        ))}
      </div>
    </div>
  )
}
