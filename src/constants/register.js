import { ROLES } from './roles'
import { isValidLegalEntityType } from './legalEntityTypes'

export const REGISTRATION_TYPES = {
  PRIVATE: 'private',
  BUSINESS: 'business',
}

export const PRIVATE_REGISTER_STEPS = {
  DETAILS: 'details',
  TERMS: 'terms',
}

export const BUSINESS_REGISTER_STEPS = {
  DETAILS: 'details',
  TERMS: 'terms',
}

export const REGISTRATION_TYPE_OPTIONS = [
  {
    id: REGISTRATION_TYPES.PRIVATE,
    label: 'Privatni korisnik',
    description: 'Stanodavac ili stanojmoprimac — ugovor o najmu stana ili kuće.',
  },
  {
    id: REGISTRATION_TYPES.BUSINESS,
    label: 'Poslovni korisnik',
    description: 'Agencija ili tvrtka — portfelj klijenata, ugovori i komunikacija.',
  },
]

export const PRIVATE_REGISTER_ROLES = [ROLES.IZNAJMLJIVAC, ROLES.KORISNIK]

export const BUSINESS_REGISTER_ROLE = ROLES.AGENT

export const GENDER_AT_BIRTH_OPTIONS = [
  { value: 'female', label: 'Ženski' },
  { value: 'male', label: 'Muški' },
]

export const PRIVATE_REGISTER_INITIAL = {
  fullName: '',
  email: '',
  password: '',
  role: ROLES.IZNAJMLJIVAC,
  gender: '',
  dateOfBirth: '',
}

export const BUSINESS_REGISTER_INITIAL = {
  companyName: '',
  legalEntityType: '',
  oib: '',
  contactPerson: '',
  email: '',
  password: '',
}

export function getTermsAudienceForRegisterRole(role) {
  if (role === ROLES.IZNAJMLJIVAC) return 'iznajmljivac'
  if (role === ROLES.KORISNIK) return 'korisnik'
  if (role === ROLES.AGENT) return 'agent'
  return null
}

export function validateBusinessRegisterDetails(form) {
  if (!form.companyName.trim()) return 'Naziv poslovnog subjekta je obavezan.'
  if (!form.legalEntityType || !isValidLegalEntityType(form.legalEntityType)) {
    return 'Odaberi tip pravne osobe.'
  }
  if (!form.oib.trim()) return 'OIB je obavezan.'
  if (!/^[0-9]{11}$/.test(form.oib.trim())) return 'OIB mora imati 11 znamenki.'
  if (!form.contactPerson.trim()) return 'Odgovorna osoba je obavezna.'
  if (!form.email.trim()) return 'Email je obavezan.'
  if (!form.password || form.password.length < 6) {
    return 'Lozinka mora imati najmanje 6 znakova.'
  }
  return null
}

export function validatePrivateRegisterDetails(form) {
  if (!form.fullName.trim()) return 'Ime i prezime je obavezno.'
  if (!form.email.trim()) return 'Email je obavezan.'
  if (!form.password || form.password.length < 6) {
    return 'Lozinka mora imati najmanje 6 znakova.'
  }
  if (!form.gender) return 'Odaberi spol pri rođenju.'
  if (!form.dateOfBirth) return 'Datum rođenja je obavezan.'

  const date = new Date(`${form.dateOfBirth}T12:00:00`)
  if (Number.isNaN(date.getTime())) return 'Datum rođenja nije ispravan.'

  const today = new Date()
  today.setHours(12, 0, 0, 0)
  if (date > today) return 'Datum rođenja ne može biti u budućnosti.'

  const minAgeDate = new Date(today)
  minAgeDate.setFullYear(minAgeDate.getFullYear() - 18)
  if (date > minAgeDate) return 'Moraš imati najmanje 18 godina.'

  return null
}

export function buildPrivateRegisterPayload(form) {
  return {
    fullName: form.fullName.trim(),
    email: form.email.trim(),
    password: form.password,
    role: form.role,
    gender: form.gender,
    dateOfBirth: form.dateOfBirth,
  }
}

export function buildBusinessRegisterPayload(form) {
  const companyName = form.companyName.trim()
  const contactPerson = form.contactPerson.trim()

  return {
    fullName: contactPerson,
    email: form.email.trim(),
    password: form.password,
    role: BUSINESS_REGISTER_ROLE,
    companyName,
    contactPerson,
    oib: form.oib.trim(),
    legalEntityType: form.legalEntityType,
  }
}
