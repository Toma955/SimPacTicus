import { createContext, useContext, useMemo, useState } from 'react'

const FinancePeriodContext = createContext(null)

export function FinancePeriodProvider({ children }) {
  const [month, setMonth] = useState(new Date().getMonth())

  const value = useMemo(
    () => ({
      month,
      setMonth,
    }),
    [month]
  )

  return <FinancePeriodContext.Provider value={value}>{children}</FinancePeriodContext.Provider>
}

export function useFinancePeriod() {
  const context = useContext(FinancePeriodContext)
  if (!context) {
    throw new Error('useFinancePeriod mora biti unutar FinancePeriodProvider')
  }
  return context
}

export function useFinancePeriodOptional() {
  return useContext(FinancePeriodContext)
}
