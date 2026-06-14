/** Trajanje plana otplate */
export const PLAN_DURATION = {
  MIN_WEEKS: 1,
  MAX_YEARS: 99,
}

export const AMOUNT_TYPE = {
  FIXED: 'fixed',
  VARIABLE: 'variable',
}

export const AMOUNT_TYPE_LABELS = {
  [AMOUNT_TYPE.FIXED]: 'Fiksan iznos',
  [AMOUNT_TYPE.VARIABLE]: 'Promjenjiv iznos',
}

export const PAYMENT_SCHEDULE = {
  MONTHLY_EACH: 'monthly_each',
  MONTHLY_END: 'monthly_end',
}

export const PAYMENT_SCHEDULE_LABELS = {
  [PAYMENT_SCHEDULE.MONTHLY_EACH]: 'Svaki mjesec',
  [PAYMENT_SCHEDULE.MONTHLY_END]: 'Kraj svakog mjeseca',
}

/**
 * Financijske kategorije — fiksni redoslijed:
 * 1 polog · 2 najamnina · 3 struja · 4 voda · 5 komunalije · 6 plin · 7 internet
 */
export const FINANCE_CATEGORIES = {
  POLOG: 'polog',
  NAJAMNINA: 'najamnina',
  STRUJA: 'struja',
  VODA: 'voda',
  KOMUNALIJE: 'komunalije',
  PLIN: 'plin',
  INTERNET: 'internet',
  ODRZAVANJE: 'odrzavanje',
  OSIGURANJE: 'osiguranje',
  TV: 'tv',
}

export const FINANCE_CATEGORY_META = {
  [FINANCE_CATEGORIES.POLOG]: {
    order: 1,
    label: 'Polog',
    required: true,
    hasMeters: false,
    description: 'Jamčevina — uplata, stanje i povrat',
  },
  [FINANCE_CATEGORIES.NAJAMNINA]: {
    order: 2,
    label: 'Najamnina',
    required: true,
    hasMeters: false,
    description: 'Mjesečna najamnina prema ugovoru',
  },
  [FINANCE_CATEGORIES.STRUJA]: {
    order: 3,
    label: 'Struja',
    required: true,
    hasMeters: true,
    description: 'HEP — obavezna stavka, brojilo se može zamijeniti',
  },
  [FINANCE_CATEGORIES.VODA]: {
    order: 4,
    label: 'Voda',
    required: true,
    hasMeters: true,
    description: 'Vodovod — obavezna stavka, brojilo se može zamijeniti',
  },
  [FINANCE_CATEGORIES.KOMUNALIJE]: {
    order: 5,
    label: 'Komunalije',
    required: true,
    hasMeters: false,
    description: 'Komunalne naknade — obavezna stavka',
  },
  [FINANCE_CATEGORIES.PLIN]: {
    order: 6,
    label: 'Plin',
    required: false,
    hasMeters: true,
    description: 'Vlasnik uključuje ako postoji plinska instalacija',
  },
  [FINANCE_CATEGORIES.INTERNET]: {
    order: 7,
    label: 'Internet',
    required: false,
    hasMeters: false,
    description: 'Vlasnik uključuje ili ukida tijekom ugovora',
  },
}

export const FINANCE_CATEGORY_LABELS = Object.fromEntries(
  Object.entries(FINANCE_CATEGORY_META).map(([key, meta]) => [key, meta.label])
)

/** Redoslijed prikaza */
export const FINANCE_CATEGORY_ORDER = Object.keys(FINANCE_CATEGORY_META).sort(
  (a, b) => FINANCE_CATEGORY_META[a].order - FINANCE_CATEGORY_META[b].order
)

/** Obavezne stavke — ne mogu se ukinuti tijekom ugovora */
export const FINANCE_REQUIRED_CATEGORIES = FINANCE_CATEGORY_ORDER.filter(
  (cat) => FINANCE_CATEGORY_META[cat].required
)

/** Opcionalne stavke — vlasnik bira pri sklapanju / tijekom ugovora */
export const FINANCE_OPTIONAL_CATEGORIES = FINANCE_CATEGORY_ORDER.filter(
  (cat) => !FINANCE_CATEGORY_META[cat].required
)

export function sortFinanceItems(items) {
  return [...items].sort(
    (a, b) =>
      (FINANCE_CATEGORY_META[a.category]?.order ?? 99) -
      (FINANCE_CATEGORY_META[b.category]?.order ?? 99)
  )
}

/** Aktivne stavke u planu (ukinute opcionalne se ne računaju) */
export function getActiveFinanceItems(items) {
  return sortFinanceItems(items.filter((item) => item.enabled !== false))
}

/** Status mjesečnog stanja */
export const MONTH_STATUS = {
  OK: 'ok',
  DEBT: 'debt',
  PARTIAL: 'partial',
}

export const MONTH_STATUS_LABELS = {
  [MONTH_STATUS.OK]: 'Sve riješeno',
  [MONTH_STATUS.DEBT]: 'Dugovanje',
  [MONTH_STATUS.PARTIAL]: 'Djelomično riješeno',
}

/** Stupci godišnje tablice — bez pologa (jednokratno) */
export const FINANCE_YEAR_TABLE_COLUMNS = [
  { id: FINANCE_CATEGORIES.NAJAMNINA, label: 'Stanarina' },
  { id: FINANCE_CATEGORIES.VODA, label: 'Voda' },
  { id: FINANCE_CATEGORIES.STRUJA, label: 'Struja' },
  { id: FINANCE_CATEGORIES.INTERNET, label: 'Internet' },
  { id: FINANCE_CATEGORIES.KOMUNALIJE, label: 'Komunalije' },
  { id: FINANCE_CATEGORIES.PLIN, label: 'Plin' },
]

export const FINANCE_YEAR_MONTH_LABELS = [
  'Siječanj',
  'Veljača',
  'Ožujak',
  'Travanj',
  'Svibanj',
  'Lipanj',
  'Srpanj',
  'Kolovoz',
  'Rujan',
  'Listopad',
  'Studeni',
  'Prosinac',
]

export const FINANCE_PERIOD_YEAR = 'year'

export function getFinanceReportYear(date = new Date()) {
  return date.getFullYear()
}

export const FINANCE_PAYMENT_DUE_DAY = 15

/** Stavke mjesečnog pregleda — redoslijed prikaza */
export const FINANCE_MONTHLY_VIEW_ITEMS = [
  {
    id: FINANCE_CATEGORIES.NAJAMNINA,
    label: 'Stanarina',
    variant: 'rent-pill',
    paymentDueDay: FINANCE_PAYMENT_DUE_DAY,
  },
  { id: FINANCE_CATEGORIES.POLOG, label: 'Polog' },
  { id: FINANCE_CATEGORIES.VODA, label: 'Voda', meter: 'voda' },
  { id: FINANCE_CATEGORIES.STRUJA, label: 'Struja', meter: 'struja' },
  { id: FINANCE_CATEGORIES.KOMUNALIJE, label: 'Komunalije', icon: 'trash' },
  { id: FINANCE_CATEGORIES.INTERNET, label: 'Internet', icon: 'internet' },
  { id: FINANCE_CATEGORIES.PLIN, label: 'Plin', icon: 'pipe' },
  { id: FINANCE_CATEGORIES.ODRZAVANJE, label: 'Održavanje', icon: 'key' },
  { id: FINANCE_CATEGORIES.OSIGURANJE, label: 'Osiguranje', icon: 'shield' },
  { id: FINANCE_CATEGORIES.TV, label: 'Max TV', variant: 'max-tv' },
]

export const FINANCE_PAYMENT_STATUS = {
  UNPAID: 'unpaid',
  PAID: 'paid',
  PARTIAL: 'partial',
}

export const FINANCE_PAYMENT_STATUS_LABELS = {
  [FINANCE_PAYMENT_STATUS.UNPAID]: 'Nije plaćeno',
  [FINANCE_PAYMENT_STATUS.PAID]: 'Plaćeno',
  [FINANCE_PAYMENT_STATUS.PARTIAL]: 'Djelomično plaćeno',
}

export function getDaysUntilPaymentDue(monthIndex, dueDay = FINANCE_PAYMENT_DUE_DAY, now = new Date()) {
  const year = now.getFullYear()
  const dueDate = new Date(year, monthIndex, dueDay)
  dueDate.setHours(23, 59, 59, 999)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((dueDate - today) / (1000 * 60 * 60 * 24))
}

export function formatPaymentDueCountdown(monthIndex, dueDay = FINANCE_PAYMENT_DUE_DAY, now = new Date()) {
  const days = getDaysUntilPaymentDue(monthIndex, dueDay, now)
  if (days > 0) return `${days} ${days === 1 ? 'dan' : 'dana'} do roka (${dueDay}.)`
  if (days === 0) return `Rok je danas (${dueDay}.)`
  const overdue = Math.abs(days)
  return `Rok prošao prije ${overdue} ${overdue === 1 ? 'dana' : 'dana'} (${dueDay}.)`
}
