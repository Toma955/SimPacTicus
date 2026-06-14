/**
 * Specifikacija PDF dokumenta ugovora — frontend mirror backend konstanti.
 * Koristi se za preview, download UI i budući PDF renderer.
 */
export const DOCUMENT_VERSION = '1.0.0'

export const HASH_ALGORITHM = 'SHA-256'

export const DOCUMENT_SECTIONS = [
  { id: 'cover', title: 'Naslovnica', order: 1 },
  { id: 'parties', title: 'Stranke ugovora', order: 2 },
  { id: 'subject', title: 'Predmet ugovora', order: 3 },
  { id: 'articles', title: 'Odredbe ugovora', order: 4 },
  { id: 'finance', title: 'Financijske stavke', order: 5 },
  { id: 'annex_object', title: 'Prilog A — Opis stana', order: 6 },
  { id: 'annex_rooms', title: 'Prilog B — Popis prostorija', order: 7 },
  { id: 'annex_meters', title: 'Prilog C — Mjerila', order: 8 },
  { id: 'annex_equipment', title: 'Prilog D — Oprema i uređaji', order: 9 },
  { id: 'annex_house_rules', title: 'Prilog E — Kućni red', order: 10 },
  { id: 'signatures', title: 'Potpisi stranaka', order: 11 },
  { id: 'integrity', title: 'Integritet dokumenta', order: 12 },
]

export const DOCUMENT_STATUS = {
  NOT_GENERATED: 'not_generated',
  DRAFT: 'draft',
  FINAL: 'final',
  SUPERSEDED: 'superseded',
}

export const FINANCE_LINE_ITEM_KINDS = {
  POLOG: 'polog',
  NAJAMNINA: 'najamnina',
  STRUJA: 'struja',
  VODA: 'voda',
  KOMUNALIJE: 'komunalije',
  PLIN: 'plin',
  INTERNET: 'internet',
}

export function formatDocumentHash(hash) {
  if (!hash) return '—'
  if (hash.startsWith('sha256:')) return hash.slice(7, 19).toUpperCase()
  return hash.slice(0, 12).toUpperCase()
}

export function getDocumentSectionTitle(sectionId) {
  return DOCUMENT_SECTIONS.find((s) => s.id === sectionId)?.title ?? sectionId
}
