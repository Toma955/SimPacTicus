import { Outlet, useLocation } from 'react-router-dom'
import { LandingPanelProvider } from '../../context/LandingPanelContext'
import PublicBottomBar from './PublicBottomBar'

export default function PublicLayout() {
  const location = useLocation()
  const isPreloaderPage = location.pathname === '/'
  const isLandingPage = location.pathname === '/info'

  if (isPreloaderPage) {
    return <Outlet />
  }

  const shell = (
    <div className="public-shell">
      <main className="public-main">
        <Outlet />
      </main>
      <footer className="public-footer">
        <PublicBottomBar />
      </footer>
    </div>
  )

  if (isLandingPage) {
    return <LandingPanelProvider>{shell}</LandingPanelProvider>
  }

  return shell
}
