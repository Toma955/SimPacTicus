import { landingContent } from './landing'

const { home, sections } = landingContent.desktop

export const platformInfoContent = {
  eyebrow: 'SimPacTicus',
  title: 'O platformi',
  lead: home.subtitle,
  intro: home.intro,
  highlights: home.highlights,
  sections: [
    { id: 'what', ...sections.what },
    { id: 'why', ...sections.why },
    { id: 'how', ...sections.how },
  ],
}
