import { Link } from 'react-router-dom'
import BrandName from '../brand/BrandName'
import SocialLoginButtons from './SocialLoginButtons'

export default function AuthCard({
  title,
  subtitle,
  children,
  footer,
  mode = 'login',
  showSocial = true,
  showEyebrow = true,
}) {
  const modeLabel = mode === 'register' ? 'Registracija' : 'Prijava'

  return (
    <section className="auth-page">
      <div className="auth-card auth-card--wide">
        <div className="auth-brand">
          <BrandName size="lg" showName />
        </div>

        <header className="auth-card-header">
          {showEyebrow && <p className="auth-eyebrow">{modeLabel}</p>}
          <h1>{title}</h1>
          {subtitle && <p className="auth-subtitle">{subtitle}</p>}
        </header>

        {showSocial && <SocialLoginButtons mode={mode} />}

        {showSocial && (
          <p className="auth-divider">
            <span>ili nastavi s emailom</span>
          </p>
        )}

        {children}

        {footer && <footer className="auth-footer">{footer}</footer>}
      </div>

      <p className="auth-back">
        <Link to="/info">← Natrag na informacije</Link>
      </p>
    </section>
  )
}
