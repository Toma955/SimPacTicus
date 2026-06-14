export const DEFAULT_ROOMMATE_AGREEMENT_TITLE = 'Cimerski ugovor o zajedničkom stanovanju'

export const DEFAULT_ROOMMATE_RULES =
  'Poštivati dogovorenu podjelu troškova, održavati red u zajedničkim prostorijama, tišina nakon 22h, goste unaprijed najaviti nositelju i cimerima.'

export function buildRoommateAgreementInitial(activeContract, holderName) {
  return {
    title: DEFAULT_ROOMMATE_AGREEMENT_TITLE,
    objectName: activeContract?.objectName || '',
    startsAt: activeContract?.startsAt?.slice(0, 10) || '',
    endsAt: activeContract?.endsAt?.slice(0, 10) || '',
    rentSplit: '',
    rulesSummary: DEFAULT_ROOMMATE_RULES,
    notes: '',
    participants: [
      { fullName: holderName || '', isHolder: true, sharePercent: '' },
      { fullName: '', isHolder: false, sharePercent: '' },
    ],
  }
}

export function validateRoommateAgreementForm(form) {
  if (!form.objectName.trim()) return 'Naziv stana je obavezan.'
  if (!form.startsAt) return 'Datum početka je obavezan.'

  const roommates = form.participants.filter((p) => !p.isHolder && p.fullName.trim())
  if (roommates.length < 1) return 'Dodaj najmanje jednog cimera.'

  return null
}

export function buildRoommateAgreementPayload(form) {
  return {
    title: form.title.trim() || DEFAULT_ROOMMATE_AGREEMENT_TITLE,
    objectName: form.objectName.trim(),
    startsAt: form.startsAt,
    endsAt: form.endsAt || null,
    rentSplit: form.rentSplit.trim(),
    rulesSummary: form.rulesSummary.trim(),
    notes: form.notes.trim(),
    participants: form.participants
      .filter((p) => p.fullName.trim())
      .map((p) => ({
        fullName: p.fullName.trim(),
        isHolder: !!p.isHolder,
        sharePercent: p.sharePercent === '' ? null : Number(p.sharePercent),
      })),
  }
}
