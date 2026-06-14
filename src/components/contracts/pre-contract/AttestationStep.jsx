import {
  ATTESTATION_DECLARATIONS,
  AUTHORIZATION_TYPE,
  CHECK_STATUS,
  SIGNER_ROLE,
} from '../../../constants/contractAccess'

function CheckResult({ check }) {
  return (
    <li className={`pre-contract-checklist-item pre-contract-checklist-item--${check.status}`}>
      <span
        className={`pre-contract-check pre-contract-check--${check.status === CHECK_STATUS.PASSED ? 'passed' : check.status === CHECK_STATUS.FAILED ? 'failed' : 'pending'}`}
        aria-hidden
      >
        {check.status === CHECK_STATUS.PASSED ? '✓' : check.status === CHECK_STATUS.FAILED ? '✕' : '○'}
      </span>
      <div>
        <p className="pre-contract-check-label">{check.label}</p>
        {check.detail && <p className="muted pre-contract-check-detail">{check.detail}</p>}
      </div>
    </li>
  )
}

export default function AttestationStep({
  selectedObject,
  declarations,
  onDeclarationChange,
  signerRole,
  onSignerRoleChange,
  authorizationType,
  onAuthorizationChange,
  ownershipChecks,
  onSubmit,
  loading,
  error,
}) {
  const allDeclared = ATTESTATION_DECLARATIONS.every((d) => declarations[d.key])
  const checksPassed = ownershipChecks?.every((c) => c.status === CHECK_STATUS.PASSED)

  return (
    <div className="pre-contract-step">
      <header className="pre-contract-step-header">
        <h3>Jamstvo vlasnika ili opunomoćenika</h3>
        <p className="muted">
          Vlasnik ili ovlašteni opunomoćenik jamči istinitost podataka i pravo iznajmljivanja
          prije početka sklapanja ugovora.
        </p>
      </header>

      {selectedObject && (
        <div className="pre-contract-object-summary">
          <strong>{selectedObject.name}</strong>
          <span className="muted">{selectedObject.address}</span>
        </div>
      )}

      <div className="pre-contract-auth-choice">
        <p className="muted stan-wizard-hint">Potpisujem kao:</p>
        <div className="stan-location-type-options">
          <label
            className={`stan-location-type-option ${signerRole === SIGNER_ROLE.OWNER ? 'stan-location-type-option--active' : ''}`}
          >
            <input
              type="radio"
              name="signerRole"
              checked={signerRole === SIGNER_ROLE.OWNER}
              onChange={() => onSignerRoleChange(SIGNER_ROLE.OWNER)}
            />
            <span className="stan-location-type-label">Vlasnik stana</span>
          </label>
          <label
            className={`stan-location-type-option ${signerRole === SIGNER_ROLE.ATTORNEY ? 'stan-location-type-option--active' : ''}`}
          >
            <input
              type="radio"
              name="signerRole"
              checked={signerRole === SIGNER_ROLE.ATTORNEY}
              onChange={() => onSignerRoleChange(SIGNER_ROLE.ATTORNEY)}
            />
            <span className="stan-location-type-label">Opunomoćenik</span>
          </label>
        </div>
      </div>

      {signerRole === SIGNER_ROLE.ATTORNEY && (
        <div className="pre-contract-auth-choice">
          <p className="muted stan-wizard-hint">Ovlast temelji se na:</p>
          <div className="stan-location-type-options">
            <label
              className={`stan-location-type-option ${authorizationType === AUTHORIZATION_TYPE.POWER_OF_ATTORNEY ? 'stan-location-type-option--active' : ''}`}
            >
              <input
                type="radio"
                name="authorizationType"
                checked={authorizationType === AUTHORIZATION_TYPE.POWER_OF_ATTORNEY}
                onChange={() => onAuthorizationChange(AUTHORIZATION_TYPE.POWER_OF_ATTORNEY)}
              />
              <span className="stan-location-type-label">Punomoć za sklapanje ugovora o najmu</span>
            </label>
          </div>
        </div>
      )}

      <fieldset className="pre-contract-declarations">
        <legend>Izjava jamstva *</legend>
        {ATTESTATION_DECLARATIONS.map((item) => (
          <label key={item.key} className="stan-wizard-check stan-wizard-check--block">
            <input
              type="checkbox"
              checked={!!declarations[item.key]}
              onChange={(e) => onDeclarationChange(item.key, e.target.checked)}
            />
            <span>
              <strong>{item.label}.</strong> {item.text}
            </span>
          </label>
        ))}
      </fieldset>

      {ownershipChecks?.length > 0 && (
        <section className="pre-contract-subsection">
          <h4>Provjera platforme</h4>
          <ul className="pre-contract-checklist">
            {ownershipChecks.map((check) => (
              <CheckResult key={check.id} check={check} />
            ))}
          </ul>
        </section>
      )}

      {ownershipChecks && !checksPassed && (
        <div className="page-alert page-alert--warning">
          Automatska provjera nije prošla. Ispravi navedeno prije nastavka na plaćanje i ugovor.
        </div>
      )}

      {checksPassed && (
        <div className="page-alert page-alert--info">
          Jamstvo je potvrđeno. Sljedeći korak je plaćanje pristupa sklapanju ugovora.
        </div>
      )}

      {error && <p className="form-error">{error}</p>}

      <div className="pre-contract-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onSubmit}
          disabled={loading || !allDeclared}
        >
          {loading ? 'Provjera…' : 'Potpiši jamstvo i nastavi'}
        </button>
      </div>
    </div>
  )
}
