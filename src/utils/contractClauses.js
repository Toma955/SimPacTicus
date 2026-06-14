import { ANSWER_TYPE, CONTRACT_QUESTIONS } from '../constants/contractWizard'

/** Lokalno sastavljanje klauzula (preview mod bez backenda) */
const CLAUSE_LIBRARY = {
  'predmet.standard_rental': {
    article: 1,
    articleTitle: 'Predmet ugovora',
    subsection: '1.1',
    text: 'Stanodavac daje u najam, a stanojmoprimac prima u najam stan naveden u ovom ugovoru, isključivo za stanovanje, sukladno važećim propisima.',
  },
  'duration.fixed_12m': {
    article: 2,
    articleTitle: 'Trajanje ugovora',
    subsection: '2.1',
    text: 'Ugovor se sklapa na određeno vrijeme od 12 mjeseci i istječe istekom ugovorenog roka, osim ako stranke pisano ne produže najam.',
  },
  'duration.fixed_custom': {
    article: 2,
    articleTitle: 'Trajanje ugovora',
    subsection: '2.1',
    text: 'Ugovor se sklapa na određeno vrijeme od {value} i istječe istekom ugovorenog roka, osim ako stranke pisano ne produže najam.',
  },
  'duration.indefinite': {
    article: 2,
    articleTitle: 'Trajanje ugovora',
    subsection: '2.1',
    text: 'Ugovor se sklapa na neodređeno vrijeme uz poštivanje otkaznih rokova propisanih ovim ugovorom i zakonom.',
  },
  'rent.monthly_advance': {
    article: 3,
    articleTitle: 'Najamnina',
    subsection: '3.1',
    text: 'Najamnina se plaća mjesečno unaprijed, najkasnije do 5. dana u mjesecu za tekući mjesec najma, na žiro-račun stanodavca.',
  },
  'rent.monthly_arrears': {
    article: 3,
    articleTitle: 'Najamnina',
    subsection: '3.2',
    text: 'Najamnina se plaća mjesečno za prethodni mjesec najma, najkasnije do 15. dana sljedećeg mjeseca.',
  },
  'deposit.one_month': {
    article: 4,
    articleTitle: 'Jamčevina',
    subsection: '4.1',
    text: 'Stanojmoprimac plaća jamčevinu u visini jedne mjesečne najamnine prije predaje stana u posjed. Jamčevina se vraća u roku od 15 dana od predaje stana, umanjena za dospjele obveze.',
  },
  'deposit.two_months': {
    article: 4,
    articleTitle: 'Jamčevina',
    subsection: '4.1',
    text: 'Stanojmoprimac plaća jamčevinu u visini dviju mjesečnih najamnina prije predaje stana u posjed. Jamčevina se vraća u roku od 15 dana od predaje stana, umanjena za dospjele obveze.',
  },
  'deposit.none': {
    article: 4,
    articleTitle: 'Jamčevina',
    subsection: '4.1',
    text: 'Stranke su suglasne da se jamčevina ne plaća.',
  },
  'deposit.custom': {
    article: 4,
    articleTitle: 'Jamčevina',
    subsection: '4.2',
    text: 'Stranke su dogovorile sljedeće u vezi jamčevine: {value}',
  },
  'utilities.tenant_all': {
    article: 5,
    articleTitle: 'Komunalije i troškovi',
    subsection: '5.1',
    text: 'Stanojmoprimac snosi sve troškove režija (struja, voda, plin/grijanje, internet i druge komunalije) prema stvarnoj potrošnji.',
  },
  'utilities.split_heating': {
    article: 5,
    articleTitle: 'Komunalije i troškovi',
    subsection: '5.1',
    text: 'Stanojmoprimac snosi troškove struje, vode i interneta. Troškovi grijania dijele se prema očitanju ili udjelu u zgradi.',
  },
  'utilities.landlord_included': {
    article: 5,
    articleTitle: 'Komunalije i troškovi',
    subsection: '5.2',
    text: 'Najamnina uključuje troškove režija navedene u ovom ugovoru. Ostale režije snosi stanojmoprimac.',
  },
  'utilities.custom': {
    article: 5,
    articleTitle: 'Komunalije i troškovi',
    subsection: '5.3',
    text: 'Stranke su dogovorile podjelu troškova na sljedeći način: {value}',
  },
  'obligations.standard': {
    article: 6,
    articleTitle: 'Obveze stranaka',
    subsection: '6.1',
    text: 'Stanojmoprimac je dužan održavati stan u urednom stanju, poštivati kućni red i ne vršiti preinake bez pisanog odobrenja stanodavca.',
  },
  'obligations.landlord_repairs': {
    article: 6,
    articleTitle: 'Obveze stranaka',
    subsection: '6.2',
    text: 'Stanodavac snosi troškove većih i nepredviđenih popravaka na stanu i zajedničkim instalacijama, osim ako je šteta nastala krivnjom stanojmoprimca.',
  },
  'obligations.custom': {
    article: 6,
    articleTitle: 'Obveze stranaka',
    subsection: '6.3',
    text: 'Stranke su dogovorile dodatne obveze: {value}',
  },
  'termination.notice_30': {
    article: 7,
    articleTitle: 'Raskid ugovora',
    subsection: '7.1',
    text: 'Svaka stranka može otkazati ugovor uz otkazni rok od 30 dana, pisanim putem, osim u slučajevima bitne povrede obveza.',
  },
  'termination.notice_90': {
    article: 7,
    articleTitle: 'Raskid ugovora',
    subsection: '7.1',
    text: 'Svaka stranka može otkazati ugovor uz otkazni rok od 90 dana, pisanim putem, osim u slučajevima bitne povrede obveza.',
  },
  'termination.law_only': {
    article: 7,
    articleTitle: 'Raskid ugovora',
    subsection: '7.2',
    text: 'Raskid ugovora moguć je isključivo pod uvjetima propisanim zakonom i ovim ugovorom.',
  },
  'termination.custom': {
    article: 7,
    articleTitle: 'Raskid ugovora',
    subsection: '7.3',
    text: 'Stranke su dogovorile sljedeće uvjete raskida: {value}',
  },
}

function resolveClauseText(clauseKey, customText = '') {
  const clause = CLAUSE_LIBRARY[clauseKey]
  if (!clause) return null
  return clause.text.replace(/\{value\}/g, customText.trim())
}

export function assembleClauses(answers, questionsBySection) {
  const clauses = []
  for (const sectionQuestions of Object.values(questionsBySection)) {
    for (const question of sectionQuestions) {
      const answer = answers[question.key]
      if (!answer?.type) continue

      let clauseKey = null
      let customText = ''

      if (answer.type === ANSWER_TYPE.OPTION) {
        const option = question.options.find((o) => o.id === answer.optionId)
        clauseKey = option?.clauseKey
      } else if (answer.type === ANSWER_TYPE.CUSTOM && answer.customText?.trim()) {
        clauseKey = question.customClauseKey
        customText = answer.customText.trim()
      }

      if (!clauseKey) continue
      const template = CLAUSE_LIBRARY[clauseKey]
      if (!template) continue

      clauses.push({
        questionKey: question.key,
        clauseKey,
        article: template.article,
        articleTitle: template.articleTitle,
        subsection: template.subsection,
        text: resolveClauseText(clauseKey, customText),
      })
    }
  }

  return clauses.sort((a, b) => {
    if (a.article !== b.article) return a.article - b.article
    return String(a.subsection).localeCompare(String(b.subsection))
  })
}

export function groupClausesByArticle(clauses) {
  const map = new Map()
  for (const clause of clauses) {
    if (!map.has(clause.article)) {
      map.set(clause.article, {
        article: clause.article,
        title: clause.articleTitle,
        subsections: [],
      })
    }
    map.get(clause.article).subsections.push(clause)
  }
  return [...map.values()].sort((a, b) => a.article - b.article)
}

export function previewContractLocally(answers) {
  const clauses = assembleClauses(answers, CONTRACT_QUESTIONS)
  return { clauses, articles: groupClausesByArticle(clauses) }
}
