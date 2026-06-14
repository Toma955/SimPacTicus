import YearlyFinanceTable from '../../components/finance/YearlyFinanceTable'
import MonthlyFinanceDetail from '../../components/finance/MonthlyFinanceDetail'
import { FINANCE_PERIOD_YEAR } from '../../constants/finance'
import { useFinancePeriod } from '../../context/FinancePeriodContext'

export default function FinancijePage() {
  const { month } = useFinancePeriod()
  const showYearlyTable = month === FINANCE_PERIOD_YEAR
  const showMonthlyDetail = !showYearlyTable && typeof month === 'number'

  return (
    <section className="dashboard-page dashboard-page--financije dashboard-page--financije-wide">
      <h1 className="sr-only">Financije</h1>

      {showYearlyTable && <YearlyFinanceTable />}
      {showMonthlyDetail && <MonthlyFinanceDetail monthIndex={month} />}
    </section>
  )
}
