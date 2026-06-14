import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const LandingPanelContext = createContext(null)

export function LandingPanelProvider({ children }) {
  const [activePanelId, setActivePanelId] = useState('home')

  const scrollToPanel = useCallback((panelId) => {
    const target = document.getElementById(`panel-${panelId}`)
    if (!target) return

    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${panelId}`)
    setActivePanelId(panelId)
  }, [])

  const value = useMemo(
    () => ({
      activePanelId,
      setActivePanelId,
      scrollToPanel,
    }),
    [activePanelId, scrollToPanel]
  )

  return (
    <LandingPanelContext.Provider value={value}>{children}</LandingPanelContext.Provider>
  )
}

export function useLandingPanels() {
  return useContext(LandingPanelContext)
}
