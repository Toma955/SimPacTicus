import { Link } from 'react-router-dom'
import BrandName from '../brand/BrandName'
import { useAuth } from '../../context/AuthContext'
import { getDefaultDashboardPath } from '../../constants/dashboardNav'
import { useFinancePeriodOptional } from '../../context/FinancePeriodContext'
import {
  FINANCE_PERIOD_YEAR,
  FINANCE_YEAR_MONTH_LABELS,
  getFinanceReportYear,
} from '../../constants/finance'

export default function DashboardBrandAnchor({ pageId }) {
  const { user } = useAuth()
  const showFinanceToolbar = pageId === 'financije'
  const financePeriod = useFinancePeriodOptional()
  const reportYear = getFinanceReportYear()

  return (
    <div className="dashboard-brand-anchor">
      <div className="dashboard-brand-row">
        <div className="dashboard-brand-panel">
          <Link
            to={getDefaultDashboardPath(user?.role)}
            className="dashboard-brand-link"
            aria-label="SimPacTicus — početna"
          >
            <BrandName size="dashboard" showName />
          </Link>
        </div>

        {showFinanceToolbar && financePeriod && (
          <>
            <label
              className={`dashboard-finance-period-chip dashboard-finance-period-chip--financije ${
                financePeriod.month === FINANCE_PERIOD_YEAR
                  ? 'dashboard-finance-period-chip--year'
                  : 'dashboard-finance-period-chip--selected'
              }`.trim()}
            >
              <span className="sr-only">Odabrani mjesec ili godišnje izvješće</span>
              <select
                className="dashboard-finance-period-select"
                value={financePeriod.month}
                onChange={(event) => {
                  const value = event.target.value
                  financePeriod.setMonth(
                    value === FINANCE_PERIOD_YEAR ? FINANCE_PERIOD_YEAR : Number(value)
                  )
                }}
                aria-label="Mjesec ili godina"
              >
                {FINANCE_YEAR_MONTH_LABELS.map((monthLabel, monthIndex) => (
                  <option key={monthLabel} value={monthIndex}>
                    {monthLabel}
                  </option>
                ))}
                <option value={FINANCE_PERIOD_YEAR}>{reportYear}</option>
              </select>
            </label>
          </>
        )}
      </div>
    </div>
  )
}
