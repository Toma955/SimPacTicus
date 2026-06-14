import {
  AMOUNT_TYPE,
  PAYMENT_SCHEDULE,
  FINANCE_CATEGORIES,
} from '../constants/finance'

const CIMER_SPLIT = [
  { name: 'Ana Stanojmoprimac', percent: 60, amount: null },
  { name: 'Marko Babić', percent: 40, amount: null },
]

const CIMER_SPLIT_SOURCE = 'Prema sporazumu — podjela 60/40'

function splitWithAmounts(total) {
  return [
    { name: 'Ana Stanojmoprimac', percent: 60, amount: Math.round(total * 0.6 * 100) / 100 },
    { name: 'Marko Babić', percent: 40, amount: Math.round(total * 0.4 * 100) / 100 },
  ]
}

export const DEMO_FINANCE_PLAN = {
  id: 1,
  contractId: 1,
  sporazumId: 1,

  durationWeeks: 52,
  durationLabel: '12 mjeseci (1 godina)',
  startsAt: '2025-09-01',
  endsAt: '2026-08-31',

  amountType: AMOUNT_TYPE.FIXED,
  schedule: PAYMENT_SCHEDULE.MONTHLY_END,
  optionalTotalAtEnd: 7800,

  contractNote:
    'Struja, voda i komunalije su obavezne tijekom cijelog ugovora. Plin i internet vlasnik uključuje ili ukida. Brojila se mogu dodati ili zamijeniti uz zapis u ugovoru.',

  items: [
    {
      id: 'polog',
      category: FINANCE_CATEGORIES.POLOG,
      label: 'Polog',
      enabled: true,
      amount: 1300,
      amountType: AMOUNT_TYPE.FIXED,
      splitEnabled: true,
      splitRules: splitWithAmounts(1300),
      splitSource: 'Podjela pologa prema sporazumu',
    },
    {
      id: 'najamnina',
      category: FINANCE_CATEGORIES.NAJAMNINA,
      label: 'Najamnina',
      enabled: true,
      amount: 650,
      amountType: AMOUNT_TYPE.FIXED,
      splitEnabled: true,
      splitRules: splitWithAmounts(650),
      splitSource: CIMER_SPLIT_SOURCE,
    },
    {
      id: 'struja',
      category: FINANCE_CATEGORIES.STRUJA,
      label: 'Struja',
      enabled: true,
      amount: null,
      amountType: AMOUNT_TYPE.VARIABLE,
      splitEnabled: true,
      splitRules: [...CIMER_SPLIT],
      splitSource: CIMER_SPLIT_SOURCE,
      meters: [
        {
          id: 'struja-2',
          label: 'Brojilo stana',
          serial: 'HEP-88421',
          installedAt: '2025-09-01',
          active: true,
        },
        {
          id: 'struja-1',
          label: 'Prethodno brojilo',
          serial: 'HEP-55201',
          installedAt: '2020-03-10',
          replacedAt: '2025-09-01',
          active: false,
        },
      ],
    },
    {
      id: 'voda',
      category: FINANCE_CATEGORIES.VODA,
      label: 'Voda',
      enabled: true,
      amount: null,
      amountType: AMOUNT_TYPE.VARIABLE,
      splitEnabled: true,
      splitRules: [...CIMER_SPLIT],
      splitSource: CIMER_SPLIT_SOURCE,
      meters: [
        {
          id: 'voda-1',
          label: 'Brojilo stana',
          serial: 'VOD-33102',
          installedAt: '2025-09-01',
          active: true,
        },
      ],
    },
    {
      id: 'komunalije',
      category: FINANCE_CATEGORIES.KOMUNALIJE,
      label: 'Komunalije',
      enabled: true,
      amount: null,
      amountType: AMOUNT_TYPE.VARIABLE,
      splitEnabled: true,
      splitRules: [...CIMER_SPLIT],
      splitSource: CIMER_SPLIT_SOURCE,
      note: 'Odvoz smeća i ostale komunalne naknade',
    },
    {
      id: 'plin',
      category: FINANCE_CATEGORIES.PLIN,
      label: 'Plin',
      enabled: true,
      amount: null,
      amountType: AMOUNT_TYPE.VARIABLE,
      splitEnabled: true,
      splitRules: [...CIMER_SPLIT],
      splitSource: CIMER_SPLIT_SOURCE,
      meters: [
        {
          id: 'plin-1',
          label: 'Plinsko brojilo',
          serial: 'PLN-9021',
          installedAt: '2025-09-01',
          active: true,
        },
      ],
    },
    {
      id: 'internet',
      category: FINANCE_CATEGORIES.INTERNET,
      label: 'Internet',
      enabled: true,
      amount: 25,
      amountType: AMOUNT_TYPE.FIXED,
      splitEnabled: true,
      splitRules: splitWithAmounts(25),
      splitSource: CIMER_SPLIT_SOURCE,
      note: 'Vlasnik može ukinuti tijekom ugovora',
    },
  ],
}
