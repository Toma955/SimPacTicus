export const DASHBOARD_NAV = [
  {
    id: 'objekti',
    path: '/dashboard/objekti',
    label: 'Objekti',
    icon: 'objekti',
    shortLabel: '1',
    description: 'Registracija stanova i vlasništvo',
    roles: ['iznajmljivac'],
  },
  {
    id: 'financije',
    path: '/dashboard/financije',
    label: 'Financije',
    icon: 'financije',
    shortLabel: '2',
    description: 'Polog, najamnina, režije i usluge',
    roles: ['iznajmljivac', 'korisnik'],
  },
  {
    id: 'dokumenti',
    path: '/dashboard/dokumenti',
    label: 'Dokumenti',
    icon: 'dokumenti',
    shortLabel: '3',
    description: 'Ugovori, sporazumi, potvrde, računi',
  },
  {
    id: 'komunikacija',
    path: '/dashboard/komunikacija',
    label: 'Komunikacija',
    icon: 'komunikacija',
    shortLabel: '4',
    description: 'Poruke, pozivi i obavijesti',
  },
  {
    id: 'problemi',
    path: '/dashboard/problemi',
    label: 'Problemi',
    icon: 'problemi',
    shortLabel: '5',
    description: 'Zahtjevi, kvarovi i situacije',
    roles: ['iznajmljivac', 'korisnik'],
  },
  {
    id: 'postavke',
    path: '/dashboard/postavke',
    label: 'Postavke',
    icon: 'postavke',
    shortLabel: '6',
    description: 'Account i preferencije',
  },
]

export const DASHBOARD_BOTTOM_CENTER = [
  ...DASHBOARD_NAV,
  {
    id: 'info',
    path: '/dashboard/info',
    label: 'Info',
    icon: 'info',
    description: 'O platformi SimPacTicus',
    theme: 'home',
  },
]

export function isDashboardNavVisible(item, role) {
  if (!item.roles?.length) return true
  return item.roles.includes(role)
}

export function getDefaultDashboardPath(role) {
  if (role === 'agent') return '/dashboard/dokumenti'
  return '/dashboard/financije'
}

export function getDashboardPageId(pathname) {
  if (pathname === '/dashboard/info' || pathname.startsWith('/dashboard/info/')) return 'info'
  if (pathname === '/info' || pathname.startsWith('/info/')) return 'info'
  const page = DASHBOARD_NAV.find(
    (item) => pathname === item.path || pathname.startsWith(`${item.path}/`)
  )
  if (page) return page.id
  if (pathname.startsWith('/dashboard/uvjeti') || pathname.startsWith('/dashboard/ugovor')) {
    return 'dokumenti'
  }
  return 'financije'
}

export const FINANCE_SECTIONS = [
  { id: 'polog', label: 'Polog', description: 'Jamčevina — uplata, stanje i povrat' },
  { id: 'najamnina', label: 'Najamnina', description: 'Mjesečna najamnina prema ugovoru' },
  { id: 'struja', label: 'Struja', description: 'Obavezno — brojilo se može zamijeniti' },
  { id: 'voda', label: 'Voda', description: 'Obavezno — brojilo se može zamijeniti' },
  { id: 'komunalije', label: 'Komunalije', description: 'Obavezne komunalne naknade' },
  { id: 'plin', label: 'Plin', description: 'Opcionalno — vlasnik uključuje' },
  { id: 'internet', label: 'Internet', description: 'Opcionalno — vlasnik uključuje ili ukida' },
]
