import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const UiPreferencesContext = createContext(null)

const STORAGE_KEY = 'simpacticus-ui-preferences'

function readStoredPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function UiPreferencesProvider({ children }) {
  const stored = readStoredPreferences()
  const [language, setLanguage] = useState(stored.language ?? 'hr')
  const [darkMode, setDarkMode] = useState(stored.darkMode ?? false)

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ language, darkMode })
    )
  }, [language, darkMode])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      darkMode,
      toggleDarkMode: () => setDarkMode((prev) => !prev),
    }),
    [language, darkMode]
  )

  return (
    <UiPreferencesContext.Provider value={value}>
      {children}
    </UiPreferencesContext.Provider>
  )
}

export function useUiPreferences() {
  const ctx = useContext(UiPreferencesContext)
  if (!ctx) {
    throw new Error('useUiPreferences mora biti unutar UiPreferencesProvider')
  }
  return ctx
}
