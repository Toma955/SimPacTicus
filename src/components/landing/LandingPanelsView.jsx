import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useDevice } from '../../context/DeviceContext'
import { useLandingPanels } from '../../context/LandingPanelContext'
import { landingContent } from '../../content/landing'
import LandingPanel from './LandingPanel'

export default function LandingPanelsView({ className = '' }) {
  const { isMobile, isTablet } = useDevice()
  const location = useLocation()
  const scrollRef = useRef(null)
  const { setActivePanelId, scrollToPanel } = useLandingPanels()

  const content = isMobile ? landingContent.mobile : landingContent.desktop
  const { home, audiences } = content

  useEffect(() => {
    const panelId = location.hash.replace('#', '') || 'home'
    const timer = window.setTimeout(() => scrollToPanel(panelId), 80)
    return () => window.clearTimeout(timer)
  }, [location.hash, scrollToPanel])

  useEffect(() => {
    const root = scrollRef.current
    if (!root) return undefined

    const panels = root.querySelectorAll('[data-panel-id]')
    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (!mostVisible) return

        const panelId = mostVisible.target.getAttribute('data-panel-id')
        if (!panelId) return

        setActivePanelId(panelId)
        if (window.location.hash !== `#${panelId}`) {
          window.history.replaceState(null, '', `#${panelId}`)
        }
      },
      {
        root,
        threshold: [0.35, 0.5, 0.65, 0.85],
      }
    )

    panels.forEach((panel) => observer.observe(panel))
    return () => observer.disconnect()
  }, [setActivePanelId])

  return (
    <div
      ref={scrollRef}
      className={`landing-panels-scroll ${isMobile ? 'landing-panels-scroll--mobile' : ''} ${isTablet ? 'landing-panels-scroll--tablet' : ''} ${className}`.trim()}
    >
      <LandingPanel
        id="home"
        variant="home"
        showBrand
        eyebrow={home.eyebrow}
        title={home.title}
        description={home.subtitle}
        intro={home.intro}
        highlights={home.highlights}
      />

      <LandingPanel
        id="stanodavac"
        variant="stanodavac"
        eyebrow={audiences.stanodavac.eyebrow}
        title={audiences.stanodavac.title}
        description={audiences.stanodavac.text}
        intro={audiences.stanodavac.intro}
        highlights={audiences.stanodavac.highlights}
      />

      <LandingPanel
        id="stanojmoprimac"
        variant="stanojmoprimac"
        eyebrow={audiences.stanojmoprimac.eyebrow}
        title={audiences.stanojmoprimac.title}
        description={audiences.stanojmoprimac.text}
        intro={audiences.stanojmoprimac.intro}
        highlights={audiences.stanojmoprimac.highlights}
      />

      <LandingPanel
        id="agencije"
        variant="agencije"
        eyebrow={audiences.agencije.eyebrow}
        title={audiences.agencije.title}
        description={audiences.agencije.text}
        highlights={audiences.agencije.highlights}
      />
    </div>
  )
}
