import { ROLES } from './roles'

export const TERMS_AUDIENCE = {
  IZNAJMLJIVAC: 'iznajmljivac',
  KORISNIK: 'korisnik',
  AGENT: 'agent',
}

export const TERMS_REQUIRED_ROLES = [ROLES.IZNAJMLJIVAC, ROLES.KORISNIK, ROLES.AGENT]

export function userNeedsTermsAcceptance(user) {
  if (!user || user.isPreview) return false
  return user.termsStatus?.required && !user.termsStatus?.accepted
}

export function formatTermsAcceptedAt(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleString('hr-HR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
