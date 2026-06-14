/** Sekcije kreiranja ugovora — sinkronizirati s Backend/src/constants/contractWizard.js */

/** Pilot: dopusti kreiranje ugovora i bez verificiranog stana */
export const CONTRACT_CREATION_PILOT = true

export const CONTRACT_SECTIONS = [
  { id: 1, key: 'predmet', title: 'Predmet ugovora', subtitle: 'Stan, stranke, početak najma' },
  { id: 2, key: 'trajanje_najam', title: 'Trajanje i najamnina', subtitle: 'Rok, iznos, dinamika plaćanja' },
  { id: 3, key: 'jamcevina', title: 'Jamčevina', subtitle: 'Visina, način i povrat' },
  { id: 4, key: 'komunalije', title: 'Komunalije i troškovi', subtitle: 'Tko snosi režije' },
  { id: 5, key: 'obveze', title: 'Obveze stranaka', subtitle: 'Održavanje, kućni red, promjene' },
  { id: 6, key: 'raskid', title: 'Raskid ugovora', subtitle: 'Otkazni rokovi i uvjeti' },
  { id: 7, key: 'pregled', title: 'Pregled ugovora', subtitle: 'Sastavljeni članci prije spremanja' },
]

export const CONTRACT_SECTION_COUNT = CONTRACT_SECTIONS.length

export const ANSWER_TYPE = {
  OPTION: 'option',
  CUSTOM: 'custom',
}

export const CONTRACT_QUESTIONS = {
  1: [
    {
      key: 'contract_subject',
      text: 'Kakav je predmet ovog ugovora?',
      options: [
        {
          id: 'standard_rental',
          label: 'Stan u najam isključivo za stanovanje',
          clauseKey: 'predmet.standard_rental',
        },
      ],
      allowCustom: false,
    },
  ],
  2: [
    {
      key: 'contract_duration',
      text: 'Na koje se vrijeme sklapa ugovor?',
      options: [
        { id: 'fixed_12m', label: 'Određeno — 12 mjeseci', clauseKey: 'duration.fixed_12m' },
        { id: 'indefinite', label: 'Neodređeno vrijeme', clauseKey: 'duration.indefinite' },
      ],
      allowCustom: true,
      customLabel: 'Određeno — ručni unos trajanja',
      customClauseKey: 'duration.fixed_custom',
      customPlaceholder: 'npr. 24 mjeseca',
    },
    {
      key: 'rent_payment',
      text: 'Kada se plaća najamnina?',
      options: [
        { id: 'monthly_advance', label: 'Mjesečno unaprijed (do 5. u mjesecu)', clauseKey: 'rent.monthly_advance' },
        { id: 'monthly_arrears', label: 'Mjesečno za prethodni mjesec (do 15.)', clauseKey: 'rent.monthly_arrears' },
      ],
      allowCustom: false,
    },
  ],
  3: [
    {
      key: 'deposit_type',
      text: 'Kako se uređuje jamčevina?',
      options: [
        { id: 'one_month', label: 'Jedna mjesečna najamnina', clauseKey: 'deposit.one_month' },
        { id: 'two_months', label: 'Dvije mjesečne najamnine', clauseKey: 'deposit.two_months' },
        { id: 'none', label: 'Bez jamčevine', clauseKey: 'deposit.none' },
      ],
      allowCustom: true,
      customLabel: 'Poseban dogovor (ručni unos)',
      customClauseKey: 'deposit.custom',
      customPlaceholder: 'Opišite visinu, rok i način povrata jamčevine',
    },
  ],
  4: [
    {
      key: 'utilities_split',
      text: 'Tko snosi komunalije i režije?',
      options: [
        { id: 'tenant_all', label: 'Stanojmoprimac sve režije', clauseKey: 'utilities.tenant_all' },
        { id: 'split_heating', label: 'Stanojmoprimac režije, grijanje prema očitanju', clauseKey: 'utilities.split_heating' },
        { id: 'landlord_included', label: 'Dio režija uključen u najamninu', clauseKey: 'utilities.landlord_included' },
      ],
      allowCustom: true,
      customLabel: 'Posebna podjela (ručni unos)',
      customClauseKey: 'utilities.custom',
      customPlaceholder: 'Opišite tko snosi struju, vodu, plin, internet…',
    },
  ],
  5: [
    {
      key: 'party_obligations',
      text: 'Koje su osnovne obveze stanojmoprimca?',
      options: [
        { id: 'standard', label: 'Uobičajeno održavanje i kućni red', clauseKey: 'obligations.standard' },
        { id: 'landlord_repairs', label: 'Uobičajeno + veće popravke na stanodavcu', clauseKey: 'obligations.landlord_repairs' },
      ],
      allowCustom: true,
      customLabel: 'Dodatne obveze (ručni unos)',
      customClauseKey: 'obligations.custom',
      customPlaceholder: 'npr. zabrana pušenja, ljubimci, preinake…',
    },
  ],
  6: [
    {
      key: 'termination_terms',
      text: 'Kako se ugovor može raskinuti?',
      options: [
        { id: 'notice_30', label: 'Otkazni rok 30 dana', clauseKey: 'termination.notice_30' },
        { id: 'notice_90', label: 'Otkazni rok 90 dana', clauseKey: 'termination.notice_90' },
        { id: 'law_only', label: 'Samo po zakonu', clauseKey: 'termination.law_only' },
      ],
      allowCustom: true,
      customLabel: 'Posebni uvjeti raskida (ručni unos)',
      customClauseKey: 'termination.custom',
      customPlaceholder: 'Opišite otkazne rokove i iznimke',
    },
  ],
}

export function getQuestionsForSection(sectionId) {
  return CONTRACT_QUESTIONS[sectionId] || []
}

export function getInitialAnswers() {
  const answers = {}
  for (let section = 1; section < CONTRACT_SECTION_COUNT; section++) {
    for (const q of getQuestionsForSection(section)) {
      answers[q.key] = { type: null, optionId: null, customText: '' }
    }
  }
  return answers
}

export function validateContractSection(sectionId, answers, meta = {}) {
  if (sectionId === 1) {
    if (!meta.objectPublicId) return 'Odaberi stan za koji se sklapa ugovor.'
  }
  if (sectionId === CONTRACT_SECTION_COUNT) return null

  for (const question of getQuestionsForSection(sectionId)) {
    const answer = answers[question.key]
    if (!answer?.type) {
      return `Odgovori na pitanje: „${question.text}”`
    }
    if (answer.type === ANSWER_TYPE.CUSTOM && !answer.customText?.trim()) {
      return `Unesi ručni odgovor za: „${question.text}”`
    }
  }
  return null
}
