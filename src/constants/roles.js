export const ROLE_CATEGORIES = {
  SYSTEM: 'system',
  EXTERNAL: 'external',
  AGENCY: 'agency',
  INTERNAL: 'internal',
}

export const ROLES = {
  ADMIN: 'admin',
  IZNAJMLJIVAC: 'iznajmljivac',
  KORISNIK: 'korisnik',
  AGENT: 'agent',
  VERIFIKATOR_OBJEKATA: 'verifikator_objekata',
  VERIFIKATOR_IDENTITETA: 'verifikator_identiteta',
  PRAVNIK: 'pravnik',
  SUPPORT: 'support',
  MEDIATOR: 'mediator',
  COMPLIANCE: 'compliance',
  FINANCE: 'finance',
  PARTNER_MANAGER: 'partner_manager',
  MARKETING: 'marketing',
  DEVOPS: 'devops',
}

export const ROLE_LABELS = {
  [ROLES.ADMIN]: 'Admin',
  [ROLES.IZNAJMLJIVAC]: 'Iznajmljivač (stanodavac)',
  [ROLES.KORISNIK]: 'Stanojmoprimac',
  [ROLES.AGENT]: 'Agent (agencija)',
  [ROLES.VERIFIKATOR_OBJEKATA]: 'Verifikator objekata',
  [ROLES.VERIFIKATOR_IDENTITETA]: 'Verifikator identiteta',
  [ROLES.PRAVNIK]: 'Pravnik',
  [ROLES.SUPPORT]: 'Korisnička podrška',
  [ROLES.MEDIATOR]: 'Spor / Mediator',
  [ROLES.COMPLIANCE]: 'Compliance / Risk',
  [ROLES.FINANCE]: 'Finance / Računovodstvo',
  [ROLES.PARTNER_MANAGER]: 'Partner Manager',
  [ROLES.MARKETING]: 'Marketing / Content',
  [ROLES.DEVOPS]: 'Engineering / DevOps',
}

export const ROLE_CATEGORY_LABELS = {
  [ROLE_CATEGORIES.SYSTEM]: 'Sustav',
  [ROLE_CATEGORIES.EXTERNAL]: 'Vanjski korisnik',
  [ROLE_CATEGORIES.AGENCY]: 'Agencija',
  [ROLE_CATEGORIES.INTERNAL]: 'Interni djelatnik',
}

export const REGISTER_ROLES = [ROLES.IZNAJMLJIVAC, ROLES.KORISNIK]

export const ROLE_HINTS = {
  [ROLES.IZNAJMLJIVAC]:
    'Sljedeći korak: registriraj stan. Bez stana ne možeš izdati ugovor.',
  [ROLES.KORISNIK]:
    'Profil je prazan dok nemaš aktivan ugovor. Prošli ugovori u arhivi.',
  [ROLES.AGENT]:
    'Pravna osoba je registrirana. Verifikacija subjekta i portfelj klijenata dolaze u sljedećoj fazi.',
  [ROLES.ADMIN]: 'Administratorski pregled cijele platforme.',
  [ROLES.VERIFIKATOR_OBJEKATA]: 'Red čekanja: verifikacija objekata i dokumentacije.',
  [ROLES.VERIFIKATOR_IDENTITETA]: 'Red čekanja: verifikacija OIB-a i identiteta.',
  [ROLES.PRAVNIK]: 'Upravljanje klauzulama i upitnicima po kategorijama.',
  [ROLES.SUPPORT]: 'Ticketi i pomoć korisnicima (ograničen pristup).',
  [ROLES.MEDIATOR]: 'Sporovi oko jamčevine — 4 seta fotografija, odluka ili eskalacija.',
  [ROLES.COMPLIANCE]: 'Nadzor transakcija, AML, regulatorni izvještaji.',
  [ROLES.FINANCE]: 'Pretplate, escrow stanja, financijski izvještaji.',
  [ROLES.PARTNER_MANAGER]: 'Integracije: HEP, vodovod, osiguranja, majstori.',
  [ROLES.MARKETING]: 'Landing page, kampanje, sadržaj.',
  [ROLES.DEVOPS]: 'Monitoring, deploy, infrastruktura.',
}

export const MODULES_BY_CATEGORY = {
  [ROLE_CATEGORIES.EXTERNAL]: [
    'Objekti',
    'Ugovori',
    'Plaćanja & polog',
    'Brojila & troškovi',
    'Komunikacija',
    'Zahtjevi',
  ],
  [ROLE_CATEGORIES.AGENCY]: ['Objekti klijenata', 'Ugovori', 'Komunikacija'],
  [ROLE_CATEGORIES.INTERNAL]: [
    'Verifikacije',
    'Pravni sadržaj',
    'Support ticketi',
    'Sporovi',
    'Compliance',
    'Finance',
    'Partneri',
    'Marketing',
    'Sustav',
  ],
  [ROLE_CATEGORIES.SYSTEM]: ['Svi moduli', 'Uloge & permisije', 'Arhitektura'],
}

export function isInternalRole(roleCategory) {
  return roleCategory === ROLE_CATEGORIES.INTERNAL || roleCategory === ROLE_CATEGORIES.SYSTEM
}
