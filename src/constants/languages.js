export const LANGUAGES = [
  { code: 'hr', label: 'HR', name: 'Hrvatski' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
]

export const DEFAULT_LANGUAGE = 'hr'

export function getLanguage(code) {
  return LANGUAGES.find((lang) => lang.code === code) ?? LANGUAGES[0]
}
