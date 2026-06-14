import { useAuth } from '../../context/AuthContext'
import { useUiPreferences } from '../../context/UiPreferencesContext'
import { LANGUAGES } from '../../constants/languages'
import { ROLE_CATEGORIES } from '../../constants/roles'
import {
  ROLE_LABELS,
  ROLE_CATEGORY_LABELS,
  ROLE_HINTS,
} from '../../constants/roles'

export default function PostavkePage() {
  const { user, logout } = useAuth()
  const { language, setLanguage } = useUiPreferences()
  const hint = ROLE_HINTS[user.role]
  const agency = user.agency
  const isAgencyUser = user.roleCategory === ROLE_CATEGORIES.AGENCY

  return (
    <section className="dashboard-page">
      <h1 className="sr-only">Postavke</h1>

      <div className="settings-grid">
        {isAgencyUser && agency && (
          <article className="panel panel-accent">
            <h2>Pravna osoba</h2>
            <dl className="meta-list">
              <div>
                <dt>Tip pravne osobe</dt>
                <dd>{agency.legalEntityTypeLabel || '—'}</dd>
              </div>
              <div>
                <dt>Kategorija</dt>
                <dd>{agency.legalEntityCategoryLabel || '—'}</dd>
              </div>
              <div>
                <dt>Naziv subjekta</dt>
                <dd>{agency.name}</dd>
              </div>
              <div>
                <dt>OIB</dt>
                <dd>{agency.oib}</dd>
              </div>
              <div>
                <dt>Odgovorna osoba</dt>
                <dd>{agency.contactPerson}</dd>
              </div>
              <div>
                <dt>Poslovni email</dt>
                <dd>{agency.contactEmail}</dd>
              </div>
              <div>
                <dt>Uloga u subjektu</dt>
                <dd>{agency.memberRoleLabel}</dd>
              </div>
              <div>
                <dt>Status verifikacije</dt>
                <dd>{agency.verifiedStatusLabel}</dd>
              </div>
            </dl>
          </article>
        )}

        <article className="panel">
          <h2>Account</h2>
          <dl className="meta-list">
            <div>
              <dt>{isAgencyUser ? 'Ime i prezime' : 'Ime'}</dt>
              <dd>{user.fullName}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Uloga</dt>
              <dd>{user.roleLabel || ROLE_LABELS[user.role]}</dd>
            </div>
            <div>
              <dt>Kategorija</dt>
              <dd>{ROLE_CATEGORY_LABELS[user.roleCategory]}</dd>
            </div>
            {user.roleCategory === 'external' && (
              <div>
                <dt>Identitet verificiran</dt>
                <dd>{user.identityVerified ? 'Da' : 'Ne'}</dd>
              </div>
            )}
            <div>
              <dt>Registracija</dt>
              <dd>{new Date(user.createdAt).toLocaleString()}</dd>
            </div>
          </dl>
        </article>

        <article className="panel">
          <h2>Preferencije</h2>
          <label className="settings-field">
            Jezik
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Izbor jezika"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </label>
        </article>

        <article className="panel panel-accent">
          <h2>Napomena</h2>
          <p>{hint}</p>
        </article>

        <article className="panel">
          <h2>Sigurnost</h2>
          <ul className="module-list">
            <li>Promjena lozinke — uskoro</li>
            <li>Dvofaktorska autentifikacija — uskoro</li>
            <li>Povezani accounti (Google, Apple…) — uskoro</li>
          </ul>
          <button type="button" className="btn btn-ghost btn-sm" onClick={logout}>
            Odjava
          </button>
        </article>
      </div>
    </section>
  )
}
