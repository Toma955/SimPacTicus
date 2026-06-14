export const AGENCY_VERIFICATION_STATUS = {
  PENDING: 'pending',
  VERIFIED: 'verified',
  REJECTED: 'rejected',
}

export const AGENCY_VERIFICATION_LABELS = {
  [AGENCY_VERIFICATION_STATUS.PENDING]: 'Na provjeri',
  [AGENCY_VERIFICATION_STATUS.VERIFIED]: 'Verificirana',
  [AGENCY_VERIFICATION_STATUS.REJECTED]: 'Odbijena',
}

export const AGENCY_MEMBER_ROLE_LABELS = {
  owner: 'Vlasnik',
  admin: 'Administrator',
  agent: 'Agent',
}
