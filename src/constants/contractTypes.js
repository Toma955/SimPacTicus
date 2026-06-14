/** Tipovi ugovora dostupni u modulu Dokumenti */
export const CONTRACT_TYPES = {
  PLATFORM: 'platform',
  NAJAM: 'najam',
  OBITELJSKI_LIGHT: 'obiteljski_light',
  POSUDBA_STANA: 'posudba_stana',
  CIMERSKI: 'cimerski',
}

export const CONTRACT_TYPE_LABELS = {
  [CONTRACT_TYPES.PLATFORM]: 'Ugovor o korištenju platforme',
  [CONTRACT_TYPES.NAJAM]: 'Ugovor o najmu stambene nekretnine (v0.1 nacrt)',
  [CONTRACT_TYPES.OBITELJSKI_LIGHT]: 'Obiteljski ugovor (light)',
  [CONTRACT_TYPES.POSUDBA_STANA]: 'Posudba stana (besplatno korištenje)',
  [CONTRACT_TYPES.CIMERSKI]: 'Cimerski ugovor',
}

export const LANDLORD_CONTRACT_TYPES = [
  CONTRACT_TYPES.PLATFORM,
  CONTRACT_TYPES.OBITELJSKI_LIGHT,
  CONTRACT_TYPES.POSUDBA_STANA,
  CONTRACT_TYPES.NAJAM,
]

export const TENANT_CONTRACT_TYPES = [
  CONTRACT_TYPES.PLATFORM,
  CONTRACT_TYPES.CIMERSKI,
  CONTRACT_TYPES.NAJAM,
]
