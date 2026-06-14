export const LANDING_SECTIONS = [
  { id: 'home', label: 'Home', icon: 'home', tone: 'home' },
  { id: 'stanodavac', label: 'Stanodavac', tone: 'stanodavac' },
  { id: 'stanojmoprimac', label: 'Stanojmoprimac', tone: 'stanojmoprimac' },
  { id: 'agencije', label: 'Agencije', tone: 'agencije' },
]

export function getLandingSection(id) {
  return LANDING_SECTIONS.find((section) => section.id === id) ?? LANDING_SECTIONS[0]
}
