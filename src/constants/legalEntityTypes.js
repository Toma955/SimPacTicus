export const LEGAL_ENTITY_CATEGORIES = {
  TRGOVACKO_DRUSTVO: 'trgovacko_drustvo',
  OBRT: 'obrt',
  OSTALO: 'ostalo',
  STRANI: 'strani',
}

export const LEGAL_ENTITY_CATEGORY_LABELS = {
  [LEGAL_ENTITY_CATEGORIES.TRGOVACKO_DRUSTVO]: 'Trgovačka društva',
  [LEGAL_ENTITY_CATEGORIES.OBRT]: 'Obrti',
  [LEGAL_ENTITY_CATEGORIES.OSTALO]: 'Ostale pravne osobe',
  [LEGAL_ENTITY_CATEGORIES.STRANI]: 'Strani subjekti',
}

export const LEGAL_ENTITY_TYPES = [
  { id: 'doo', label: 'd.o.o. (društvo s ograničenom odgovornošću)', category: LEGAL_ENTITY_CATEGORIES.TRGOVACKO_DRUSTVO },
  { id: 'jdoo', label: 'j.d.o.o. (jednostavno d.o.o.)', category: LEGAL_ENTITY_CATEGORIES.TRGOVACKO_DRUSTVO },
  { id: 'dd', label: 'd.d. (dioničko društvo)', category: LEGAL_ENTITY_CATEGORIES.TRGOVACKO_DRUSTVO },
  { id: 'kd', label: 'k.d. (komanditno društvo)', category: LEGAL_ENTITY_CATEGORIES.TRGOVACKO_DRUSTVO },
  { id: 'jtd', label: 'j.t.d. (javno trgovačko društvo)', category: LEGAL_ENTITY_CATEGORIES.TRGOVACKO_DRUSTVO },
  { id: 'obrt', label: 'Obrt (fizička osoba s OIB-om obrta)', category: LEGAL_ENTITY_CATEGORIES.OBRT },
  { id: 'zajednicki_obrt', label: 'Zajednički obrt', category: LEGAL_ENTITY_CATEGORIES.OBRT },
  { id: 'udruga', label: 'Udruge', category: LEGAL_ENTITY_CATEGORIES.OSTALO },
  { id: 'ustanova', label: 'Ustanove (škole, bolnice, domovi)', category: LEGAL_ENTITY_CATEGORIES.OSTALO },
  { id: 'zadruga', label: 'Zadruge', category: LEGAL_ENTITY_CATEGORIES.OSTALO },
  { id: 'vjerska_zajednica', label: 'Vjerske zajednice', category: LEGAL_ENTITY_CATEGORIES.OSTALO },
  { id: 'predstavnistvo', label: 'Predstavništva stranih firmi', category: LEGAL_ENTITY_CATEGORIES.OSTALO },
  { id: 'drzavno_tijelo', label: 'Državna tijela / Ministarstva / Lokalna samouprava', category: LEGAL_ENTITY_CATEGORIES.OSTALO },
  { id: 'strana_poslovnica', label: 'Strane firme s poslovnicom u HR', category: LEGAL_ENTITY_CATEGORIES.STRANI },
  { id: 'ambasada_konzulat', label: 'Ambasade/konzulati (poseban status)', category: LEGAL_ENTITY_CATEGORIES.STRANI },
]

const TYPE_BY_ID = Object.fromEntries(LEGAL_ENTITY_TYPES.map((type) => [type.id, type]))

export const LEGAL_ENTITY_GROUPS = Object.values(LEGAL_ENTITY_CATEGORIES).map((categoryId) => ({
  id: categoryId,
  label: LEGAL_ENTITY_CATEGORY_LABELS[categoryId],
  types: LEGAL_ENTITY_TYPES.filter((type) => type.category === categoryId),
}))

export function isValidLegalEntityType(typeId) {
  return !!TYPE_BY_ID[typeId]
}

export function getLegalEntityTypeLabel(typeId) {
  return TYPE_BY_ID[typeId]?.label || typeId || '—'
}

export function getLegalEntityCategoryLabel(typeId) {
  const type = TYPE_BY_ID[typeId]
  if (!type) return '—'
  return LEGAL_ENTITY_CATEGORY_LABELS[type.category] || type.category
}

export function getLegalEntityPublicMeta(typeId) {
  const type = TYPE_BY_ID[typeId]
  if (!type) return null
  return {
    id: type.id,
    label: type.label,
    categoryId: type.category,
    categoryLabel: LEGAL_ENTITY_CATEGORY_LABELS[type.category],
  }
}
