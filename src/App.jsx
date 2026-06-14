import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { DeviceProvider } from './context/DeviceContext'
import PublicLayout from './components/layout/PublicLayout'
import DashboardLayout from './components/layout/DashboardLayout'
import DashboardHomeRedirect from './components/auth/DashboardHomeRedirect'
import ProtectedRoute from './components/auth/ProtectedRoute'
import RoleDashboardGate from './components/auth/RoleDashboardGate'
import PreloaderPage from './components/landing/PreloaderPage'
import InfoPage from './components/landing/InfoPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import FinancijePage from './pages/dashboard/FinancijePage'
import ObjektiPage from './pages/dashboard/ObjektiPage'
import DokumentiPage from './pages/dashboard/DokumentiPage'
import KomunikacijaPage from './pages/dashboard/KomunikacijaPage'
import ProblemiPage from './pages/dashboard/ProblemiPage'
import PostavkePage from './pages/dashboard/PostavkePage'
import DashboardInfoPage from './pages/dashboard/DashboardInfoPage'
import { UiPreferencesProvider } from './context/UiPreferencesContext'
import './App.css'

export default function App() {
  return (
    <DeviceProvider>
      <AuthProvider>
        <UiPreferencesProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route index element={<PreloaderPage />} />
              <Route path="info" element={<InfoPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="login" element={<LoginPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardHomeRedirect />} />
                <Route
                  path="financije"
                  element={
                    <RoleDashboardGate allowedRoles={['iznajmljivac', 'korisnik']}>
                      <FinancijePage />
                    </RoleDashboardGate>
                  }
                />
                <Route path="objekti" element={<ObjektiPage />} />
                <Route path="dokumenti" element={<DokumentiPage />} />
                <Route
                  path="ugovor"
                  element={<Navigate to="/dashboard/dokumenti?tab=ugovori&platform=1" replace />}
                />
                <Route path="komunikacija" element={<KomunikacijaPage />} />
                <Route
                  path="problemi"
                  element={
                    <RoleDashboardGate allowedRoles={['iznajmljivac', 'korisnik']}>
                      <ProblemiPage />
                    </RoleDashboardGate>
                  }
                />
                <Route path="postavke" element={<PostavkePage />} />
                <Route path="info" element={<DashboardInfoPage />} />
                <Route
                  path="uvjeti"
                  element={<Navigate to="/dashboard/dokumenti?tab=ugovori&platform=1" replace />}
                />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
        </UiPreferencesProvider>
      </AuthProvider>
    </DeviceProvider>
  )
}
