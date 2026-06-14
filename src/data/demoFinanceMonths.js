import { MONTH_STATUS, FINANCE_CATEGORIES } from '../constants/finance'

/** Mjesečna stanja za plan Sep 2025 – Kol 2026 (demo) */
export const DEMO_FINANCE_MONTHS = [
  {
    key: '2025-09',
    label: 'Rujan 2025',
    status: MONTH_STATUS.OK,
    totalDue: 0,
    lines: [],
  },
  {
    key: '2025-10',
    label: 'Listopad 2025',
    status: MONTH_STATUS.OK,
    totalDue: 0,
    lines: [],
  },
  {
    key: '2025-11',
    label: 'Studeni 2025',
    status: MONTH_STATUS.OK,
    totalDue: 0,
    lines: [],
  },
  {
    key: '2025-12',
    label: 'Prosinac 2025',
    status: MONTH_STATUS.OK,
    totalDue: 0,
    lines: [],
  },
  {
    key: '2026-01',
    label: 'Siječanj 2026',
    status: MONTH_STATUS.OK,
    totalDue: 0,
    lines: [],
  },
  {
    key: '2026-02',
    label: 'Veljača 2026',
    status: MONTH_STATUS.OK,
    totalDue: 0,
    lines: [],
  },
  {
    key: '2026-03',
    label: 'Ožujak 2026',
    status: MONTH_STATUS.OK,
    totalDue: 0,
    lines: [],
  },
  {
    key: '2026-04',
    label: 'Travanj 2026',
    status: MONTH_STATUS.OK,
    totalDue: 0,
    lines: [],
  },
  {
    key: '2026-05',
    label: 'Svibanj 2026',
    status: MONTH_STATUS.DEBT,
    totalDue: 767.5,
    lines: [
      { label: 'Najamnina — svibanj', amount: 650, category: FINANCE_CATEGORIES.NAJAMNINA },
      { label: 'Struja — svibanj', amount: 45.2, category: FINANCE_CATEGORIES.STRUJA },
      { label: 'Voda — svibanj', amount: 19.8, category: FINANCE_CATEGORIES.VODA },
      { label: 'Komunalije — svibanj', amount: 15, category: FINANCE_CATEGORIES.KOMUNALIJE },
      { label: 'Plin — svibanj', amount: 12.5, category: FINANCE_CATEGORIES.PLIN },
      { label: 'Internet — svibanj', amount: 25, category: FINANCE_CATEGORIES.INTERNET },
    ],
  },
  {
    key: '2026-06',
    label: 'Lipanj 2026',
    status: MONTH_STATUS.DEBT,
    totalDue: 1423.3,
    isCurrent: true,
    lines: [
      {
        label: 'Najamnina — svibanj (neplaćeno)',
        amount: 650,
        category: FINANCE_CATEGORIES.NAJAMNINA,
      },
      { label: 'Najamnina — lipanj', amount: 650, category: FINANCE_CATEGORIES.NAJAMNINA },
      { label: 'Struja — lipanj', amount: 48.5, category: FINANCE_CATEGORIES.STRUJA },
      { label: 'Voda — lipanj', amount: 22.3, category: FINANCE_CATEGORIES.VODA },
      { label: 'Komunalije — lipanj', amount: 15, category: FINANCE_CATEGORIES.KOMUNALIJE },
      { label: 'Plin — lipanj', amount: 12.5, category: FINANCE_CATEGORIES.PLIN },
      { label: 'Internet — lipanj', amount: 25, category: FINANCE_CATEGORIES.INTERNET },
    ],
  },
  {
    key: '2026-07',
    label: 'Srpanj 2026',
    status: MONTH_STATUS.OK,
    totalDue: 0,
    lines: [],
    note: 'Još nije dospjelo',
  },
  {
    key: '2026-08',
    label: 'Kolovoz 2026',
    status: MONTH_STATUS.OK,
    totalDue: 0,
    lines: [],
    note: 'Još nije dospjelo',
  },
]

export function getDefaultMonthKey() {
  const current = DEMO_FINANCE_MONTHS.find((m) => m.isCurrent)
  return current?.key ?? DEMO_FINANCE_MONTHS[DEMO_FINANCE_MONTHS.length - 1].key
}
