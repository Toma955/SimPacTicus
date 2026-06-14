export const DEFAULT_POSUDBA_TITLE = 'Ugovor o posudbi stana (besplatno korištenje)'

export const DEFAULT_POSUDBA_CONDITIONS =
  'Posudoprimac koristi stan pažljivo, održava ga u urednom stanju, poštuje kućni red i ne otuđuje predmet posudbe. Posuditelj zadržava pravo pregleda uz prethodnu obavijest.'

export const DEFAULT_POSUDBA_UTILITIES =
  'Režije i troškovi korištenja snosi posudoprimac, osim ako nije drukčije navedeno u ovom ugovoru.'

export const POSUDBA_STANA_INITIAL = {
  title: DEFAULT_POSUDBA_TITLE,
  propertyLabel: '',
  borrowerFullName: '',
  borrowerEmail: '',
  purpose: '',
  startsAt: '',
  endsAt: '',
  utilitiesNote: DEFAULT_POSUDBA_UTILITIES,
  conditions: DEFAULT_POSUDBA_CONDITIONS,
  notes: '',
}

export function validatePosudbaStanaForm(form) {
  if (!form.propertyLabel.trim()) return 'Adresa ili naziv stana je obavezan.'
  if (!form.borrowerFullName.trim()) return 'Ime posudoprimca je obavezno.'
  if (!form.startsAt) return 'Datum početka je obavezan.'
  return null
}

export function buildPosudbaStanaPayload(form) {
  return {
    title: form.title.trim() || DEFAULT_POSUDBA_TITLE,
    propertyLabel: form.propertyLabel.trim(),
    borrowerFullName: form.borrowerFullName.trim(),
    borrowerEmail: form.borrowerEmail.trim(),
    purpose: form.purpose.trim(),
    startsAt: form.startsAt,
    endsAt: form.endsAt || null,
    utilitiesNote: form.utilitiesNote.trim(),
    conditions: form.conditions.trim(),
    notes: form.notes.trim(),
  }
}
