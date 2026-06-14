import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AuthCard from '../components/auth/AuthCard'
import PreviewLoginButtons from '../components/auth/PreviewLoginButtons'
import { getDefaultDashboardPath } from '../constants/dashboardNav'

export default function LoginPage() {
  const { login, isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const loggedInUser = await login(form)
      navigate(getDefaultDashboardPath(loggedInUser.role))
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (isAuthenticated) return <Navigate to={getDefaultDashboardPath(user?.role)} replace />

  return (
    <AuthCard
      mode="login"
      title="Prijava"
      showEyebrow={false}
      showSocial={!submitting}
      footer={
        !submitting && (
          <>
            Nemaš account? <Link to="/register">Registriraj se</Link>
          </>
        )
      }
    >
      {submitting ? (
        <div className="auth-progress" role="status" aria-live="polite">
          <div className="preloader-bar">
            <div className="preloader-bar-fill" />
          </div>
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="auth-form">
            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </label>

            <label>
              Lozinka
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
            </label>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-primary btn-block">
              Prijavi se
            </button>
          </form>

          <PreviewLoginButtons />
        </>
      )}
    </AuthCard>
  )
}
