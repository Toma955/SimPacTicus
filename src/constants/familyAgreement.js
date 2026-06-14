export const FAMILY_MEMBER_ROLES = {
  RODITELJ: 'roditelj',
  SKRBNIK: 'skrbnik',
  DIJETE: 'dijete',
  CLAN: 'clan_obitelji',
}

export const FAMILY_MEMBER_ROLE_OPTIONS = [
  { value: FAMILY_MEMBER_ROLES.RODITELJ, label: 'Roditelj' },
  { value: FAMILY_MEMBER_ROLES.SKRBNIK, label: 'Skrbnik' },
  { value: FAMILY_MEMBER_ROLES.DIJETE, label: 'Dijete' },
  { value: FAMILY_MEMBER_ROLES.CLAN, label: 'Član obitelji' },
]

export const DEFAULT_FAMILY_AGREEMENT_TITLE = 'Obiteljski ugovor o stanovanju (light)'

export const DEFAULT_HOUSE_RULES =
  'Zajednički prostori održavati urednima, poštivati noćni mir, goste unaprijed najaviti, troškove režija podmiriti dogovorenim rokom.'

export const FAMILY_AGREEMENT_INITIAL = {
  title: DEFAULT_FAMILY_AGREEMENT_TITLE,
  propertyLabel: '',
  startsAt: '',
  endsAt: '',
  monthlyContribution: '',
  houseRules: DEFAULT_HOUSE_RULES,
  notes: '',
  members: [
    { fullName: '', role: FAMILY_MEMBER_ROLES.RODITELJ },
    { fullName: '', role: FAMILY_MEMBER_ROLES.DIJETE },
  ],
}

export function validateFamilyAgreementForm(form) {
  if (!form.propertyLabel.trim()) return 'Adresa ili naziv stana je obavezna.'
  if (!form.startsAt) return 'Datum početka je obavezan.'

  const validMembers = form.members.filter((m) => m.fullName.trim())
  if (validMembers.length < 2) return 'Unesi najmanje dvije osobe u obiteljski ugovor.'

  if (form.monthlyContribution !== '' && Number(form.monthlyContribution) < 0) {
    return 'Mjesečni doprinos mora biti pozitivan broj.'
  }

  return null
}

export function buildFamilyAgreementPayload(form) {
  return {
    title: form.title.trim() || DEFAULT_FAMILY_AGREEMENT_TITLE,
    propertyLabel: form.propertyLabel.trim(),
    startsAt: form.startsAt,
    endsAt: form.endsAt || null,
    monthlyContribution: form.monthlyContribution === '' ? null : Number(form.monthlyContribution),
    houseRules: form.houseRules.trim(),
    notes: form.notes.trim(),
    members: form.members
      .filter((m) => m.fullName.trim())
      .map((m) => ({ fullName: m.fullName.trim(), role: m.role })),
  }
}
