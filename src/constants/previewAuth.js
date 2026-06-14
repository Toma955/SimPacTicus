import { ROLE_CATEGORIES, ROLE_LABELS, ROLES } from './roles'

export const PREVIEW_TOKEN_PREFIX = 'preview-token-'

export const PREVIEW_ROLES = [ROLES.IZNAJMLJIVAC, ROLES.AGENT, ROLES.KORISNIK]

export const PREVIEW_ROLE_BUTTONS = [
  {
    role: ROLES.IZNAJMLJIVAC,
    label: 'Vlasnik',
    description: 'Pregled kao stanodavac — bez podataka',
  },
  {
    role: ROLES.AGENT,
    label: 'Agent',
    description: 'Pregled kao agencija — bez podataka',
  },
  {
    role: ROLES.KORISNIK,
    label: 'Korisnik',
    description: 'Pregled kao stanojmoprimac — bez podataka',
  },
]

const PREVIEW_USERS = {
  [ROLES.IZNAJMLJIVAC]: {
    id: 'usr_preview_vlasnik',
    email: 'preview-vlasnik@ugovorapp.hr',
    fullName: 'Marko Stanodavac',
    role: ROLES.IZNAJMLJIVAC,
    roleLabel: ROLE_LABELS[ROLES.IZNAJMLJIVAC],
    roleCategory: ROLE_CATEGORIES.EXTERNAL,
    identityVerified: false,
    permissions: [],
    isPreview: true,
    createdAt: new Date().toISOString(),
  },
  [ROLES.AGENT]: {
    id: 'usr_preview_agent',
    email: 'preview-agent@ugovorapp.hr',
    fullName: 'Iva Horvat',
    role: ROLES.AGENT,
    roleLabel: ROLE_LABELS[ROLES.AGENT],
    roleCategory: ROLE_CATEGORIES.AGENCY,
    identityVerified: false,
    permissions: [],
    isPreview: true,
    createdAt: new Date().toISOString(),
    agency: {
      id: 'agc_preview_horizon',
      name: 'Agencija Horizon d.o.o.',
      oib: '50800768170',
      contactEmail: 'preview-agent@ugovorapp.hr',
      contactPerson: 'Iva Horvat',
      legalEntityType: 'doo',
      legalEntityTypeLabel: 'd.o.o. (društvo s ograničenom odgovornošću)',
      legalEntityCategoryLabel: 'Trgovačka društva',
      memberRole: 'owner',
      memberRoleLabel: 'Vlasnik',
      verifiedStatus: 'pending',
      verifiedStatusLabel: 'Na provjeri',
      verifiedAt: null,
      createdAt: new Date().toISOString(),
    },
  },
  [ROLES.KORISNIK]: {
    id: 'usr_preview_korisnik',
    email: 'preview-korisnik@ugovorapp.hr',
    fullName: 'Ana Stanojmoprimac',
    role: ROLES.KORISNIK,
    roleLabel: ROLE_LABELS[ROLES.KORISNIK],
    roleCategory: ROLE_CATEGORIES.EXTERNAL,
    identityVerified: false,
    permissions: [],
    isPreview: true,
    createdAt: new Date().toISOString(),
  },
}

export function getPreviewToken(role) {
  return `${PREVIEW_TOKEN_PREFIX}${role}`
}

export function isPreviewToken(token) {
  return typeof token === 'string' && token.startsWith(PREVIEW_TOKEN_PREFIX)
}

export function getPreviewUserByToken(token) {
  if (!isPreviewToken(token)) return null
  const role = token.slice(PREVIEW_TOKEN_PREFIX.length)
  return PREVIEW_USERS[role] ?? null
}

export function getPreviewUser(role) {
  return PREVIEW_USERS[role] ?? null
}
