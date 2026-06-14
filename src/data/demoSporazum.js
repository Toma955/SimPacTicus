export const DEMO_SPORAZUM = {
  active: {
    id: 1,
    contractId: 1,
    status: 'active',
    statusLabel: 'Aktivan',
    title: 'Sporazum o zajedničkom stanovanju',
    objectName: 'Stan — Ilica 42',
    startsAt: '2025-09-01',
    participants: [
      { name: 'Ana Stanojmoprimac', role: 'nositelj', isHolder: true },
      { name: 'Marko Babić', role: 'cimer', isHolder: false },
    ],
    rulesSummary:
      'Podjela najamnine 60/40, red u zajedničkim prostorijama, tišina nakon 22h, obavijest pri gostima.',
  },
  archived: [
    {
      id: 2,
      status: 'archived',
      statusLabel: 'Arhiviran',
      title: 'Sporazum — Martićeva 8',
      objectName: 'Garsonijera — Martićeva 8',
      startsAt: '2021-06-01',
      endsAt: '2022-05-31',
      participants: [
        { name: 'Ana Stanojmoprimac', role: 'cimer', isHolder: false },
        { name: 'Petra Kovač', role: 'nositelj', isHolder: true },
      ],
      rulesSummary: 'Podjela troškova 50/50, rotacija čišćenja.',
    },
  ],
}
