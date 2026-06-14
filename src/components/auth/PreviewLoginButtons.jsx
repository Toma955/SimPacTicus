import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { PREVIEW_ROLE_BUTTONS } from '../../constants/previewAuth'
import { getDefaultDashboardPath } from '../../constants/dashboardNav'

export default function PreviewLoginButtons() {
  const { previewLogin } = useAuth()
  const navigate = useNavigate()

  const handlePreview = (role) => {
    previewLogin(role)
    navigate(getDefaultDashboardPath(role))
  }

  return (
    <div className="preview-login">
      <p className="preview-login-label">Brzi pregled platforme</p>
      <div className="preview-login-buttons">
        {PREVIEW_ROLE_BUTTONS.map(({ role, label, description }) => (
          <button
            key={role}
            type="button"
            className={`btn btn-outline preview-login-btn preview-login-btn--${role}`}
            onClick={() => handlePreview(role)}
            title={description}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="preview-login-hint muted">Prazan dashboard — bez demo podataka</p>
    </div>
  )
}
