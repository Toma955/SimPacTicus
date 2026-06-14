import {
  CONTRACT_CREATION_PILOT,
  CONTRACT_SECTIONS,
  getQuestionsForSection,
} from '../../../constants/contractWizard'
import { formatStanLocation } from '../../../constants/objects'
import { VERIFICATION_STATUS, VERIFICATION_STATUS_LABELS } from '../../../constants/stanWizard'
import ContractSection from './ContractSection'
import ContractQuestion from './ContractQuestion'

export function Step1Predmet({
  objects,
  objectPublicId,
  onObjectChange,
  answers,
  onAnswerChange,
  disabled,
}) {
  const eligibleObjects = CONTRACT_CREATION_PILOT
    ? objects
    : objects.filter((o) => o.verificationStatus === 'approved')

  return (
    <ContractSection section={CONTRACT_SECTIONS[0]}>
      <p className="muted stan-wizard-hint">
        {CONTRACT_CREATION_PILOT
          ? 'Odaberi stan (pilot mod — verifikacija nije obavezna). Odgovori u sljedećim sekcijama grade članke ugovora.'
          : 'Odaberi verificirani stan. Odgovori u sljedećim sekcijama automatski grade članke ugovora.'}
      </p>
      {eligibleObjects.length === 0 ? (
        <div className="page-alert page-alert--info">
          {CONTRACT_CREATION_PILOT
            ? 'Nema registriranih stanova. Prvo dodaj stan u Financijama.'
            : 'Nema verificiranih stanova. Prvo registriraj i verificiraj stan u Financijama.'}
        </div>
      ) : (
        <div className="contract-object-options">
          {eligibleObjects.map((stan) => (
            <label
              key={stan.id}
              className={`stan-location-type-option ${objectPublicId === stan.id ? 'stan-location-type-option--active' : ''}`}
            >
              <input
                type="radio"
                name="objectPublicId"
                value={stan.id}
                checked={objectPublicId === stan.id}
                onChange={(e) => onObjectChange(e.target.value)}
                disabled={disabled}
              />
              <span className="stan-location-type-label">{stan.name}</span>
              <span className="muted stan-location-type-desc">{formatStanLocation(stan)}</span>
            </label>
          ))}
        </div>
      )}
      {getQuestionsForSection(1).map((question) => (
        <ContractQuestion
          key={question.key}
          question={question}
          answer={answers[question.key]}
          onChange={(value) => onAnswerChange(question.key, value)}
          disabled={disabled}
        />
      ))}
    </ContractSection>
  )
}

export function StepQuestions({ sectionId, answers, onAnswerChange, disabled }) {
  const section = CONTRACT_SECTIONS[sectionId - 1]
  const questions = getQuestionsForSection(sectionId)

  return (
    <ContractSection section={section}>
      <p className="muted stan-wizard-hint">
        Odaberi jedan odgovor ili ručni unos — odgovarajuća klauzula umeće se u ugovor.
      </p>
      {questions.map((question) => (
        <ContractQuestion
          key={question.key}
          question={question}
          answer={answers[question.key]}
          onChange={(value) => onAnswerChange(question.key, value)}
          disabled={disabled}
        />
      ))}
    </ContractSection>
  )
}

export function StepPregled({ objectPublicId, objects, articles, loading }) {
  const stan = objects.find((o) => o.id === objectPublicId)

  return (
    <ContractSection section={CONTRACT_SECTIONS[6]}>
      <p className="muted stan-wizard-hint">
        Pregled sastavljenih članaka i podčlanaka prije spremanja ugovora.
      </p>

      {stan && (
        <div className="contract-preview-object page-alert page-alert--info">
          <strong>{stan.name}</strong>
          <span className="muted"> · {formatStanLocation(stan)}</span>
          <span className="object-status object-status--approved">
            {VERIFICATION_STATUS_LABELS[VERIFICATION_STATUS.APPROVED]}
          </span>
        </div>
      )}

      {loading && <p className="muted">Sastavljam klauzule…</p>}

      {!loading && articles.length === 0 && (
        <div className="contracts-empty">
          <p className="muted">Nema klauzula — provjeri odgovore u prethodnim sekcijama.</p>
        </div>
      )}

      {!loading && articles.length > 0 && (
        <div className="contract-preview-articles">
          {articles.map((article) => (
            <article key={article.article} className="contract-preview-article">
              <h5>
                Članak {article.article}. {article.title}
              </h5>
              <ol className="contract-preview-subsections">
                {article.subsections.map((sub) => (
                  <li key={sub.subsection}>
                    <strong>{sub.subsection}.</strong> {sub.text}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      )}
    </ContractSection>
  )
}
