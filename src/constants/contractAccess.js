/** Naknada za pristup sklapanju ugovora (EUR) */
export const CONTRACT_ACCESS_FEE_EUR = 30

export const CONTRACT_ACCESS_PAYMENT_PILOT = true

export const CONTRACT_ACCESS_REQUIRED = true

export const AUTHORIZATION_TYPE = {
  IDENTITY: 'identity',
  POWER_OF_ATTORNEY: 'power_of_attorney',
}

export const SIGNER_ROLE = {
  OWNER: 'vlasnik',
  ATTORNEY: 'opunomocenik',
}

export const CHECK_STATUS = {
  PENDING: 'pending',
  PASSED: 'passed',
  FAILED: 'failed',
}

export const ATTESTATION_DECLARATIONS = [
  {
    key: 'correct_stan',
    label: 'Točan stan',
    text: 'Jamčim da je riječ o stanu odabranom u prethodnom koraku i da se podaci o adresi i katastru podudaraju.',
  },
  {
    key: 'legal_right',
    label: 'Pravo iznajmljivanja',
    text: 'Jamčim da imam zakonsko pravo iznajmljivati ovaj stan (vlasnik sam ili djelujem kao ovlašteni opunomoćenik).',
  },
  {
    key: 'truthful_data',
    label: 'Istinitost podataka',
    text: 'Jamčim da su svi podaci o stanu, brojilima, stanju prostorija i uređaja uneseni istinito i potpuno.',
  },
  {
    key: 'not_rented',
    label: 'Stan nije iznajmljen',
    text: 'Jamčim da stan trenutno nije iznajmljen niti postoji aktivan ugovor o najmu na ovom stanu.',
  },
]

export const PAYMENT_PROVIDERS = [
  { id: 'google_pay', label: 'Google Pay', description: 'Brzo plaćanje Google računom' },
  { id: 'apple_pay', label: 'Apple Pay', description: 'Plaćanje putem Apple Walleta' },
  { id: 'aircash', label: 'Aircash', description: 'Plaćanje Aircash transakcijom' },
  { id: 'revolut', label: 'Revolut', description: 'Plaćanje Revolut transferom' },
]

export const PRE_CONTRACT_STEPS = [
  { id: 1, key: 'select', title: 'Odabir stana', subtitle: 'Koji stan se izdaje' },
  { id: 2, key: 'condition', title: 'Stanje stana', subtitle: 'Napomene, brojila, slike' },
  { id: 3, key: 'attestation', title: 'Jamstvo vlasnika', subtitle: 'Potvrda i ovlast' },
  { id: 4, key: 'payment', title: 'Plaćanje', subtitle: 'Pristup ugovoru' },
  { id: 5, key: 'contract', title: 'Ugovor', subtitle: 'Wizard i članci' },
]

export function formatAccessFee(amount = CONTRACT_ACCESS_FEE_EUR) {
  return new Intl.NumberFormat('hr-HR', { style: 'currency', currency: 'EUR' }).format(amount)
}

export function isAttestationComplete(session) {
  return !!session?.attestationCompletedAt
    && session.ownershipChecks?.every((c) => c.status === CHECK_STATUS.PASSED)
}

export function isConditionComplete(session) {
  return !!session?.conditionCompletedAt
}

export function isPaymentComplete(session) {
  return session?.paymentStatus === 'completed' || session?.canProceedToContract
}

export function getEmptyDeclarations() {
  return ATTESTATION_DECLARATIONS.reduce((acc, d) => ({ ...acc, [d.key]: false }), {})
}
