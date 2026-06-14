import { ANSWER_TYPE } from '../../../constants/contractWizard'

export default function ContractQuestion({ question, answer, onChange, disabled }) {
  const handleOption = (optionId) => {
    onChange({
      type: ANSWER_TYPE.OPTION,
      optionId,
      customText: '',
    })
  }

  const handleCustomSelect = () => {
    onChange({
      type: ANSWER_TYPE.CUSTOM,
      optionId: null,
      customText: answer?.customText || '',
    })
  }

  const handleCustomText = (e) => {
    onChange({
      type: ANSWER_TYPE.CUSTOM,
      optionId: null,
      customText: e.target.value,
    })
  }

  return (
    <fieldset className="contract-question">
      <legend className="contract-question-text">{question.text}</legend>
      <div className="contract-question-options">
        {question.options.map((option) => (
          <label
            key={option.id}
            className={`contract-question-option ${answer?.type === ANSWER_TYPE.OPTION && answer.optionId === option.id ? 'contract-question-option--active' : ''}`}
          >
            <input
              type="radio"
              name={question.key}
              value={option.id}
              checked={answer?.type === ANSWER_TYPE.OPTION && answer.optionId === option.id}
              onChange={() => handleOption(option.id)}
              disabled={disabled}
            />
            <span>{option.label}</span>
          </label>
        ))}

        {question.allowCustom && (
          <label
            className={`contract-question-option contract-question-option--custom ${answer?.type === ANSWER_TYPE.CUSTOM ? 'contract-question-option--active' : ''}`}
          >
            <input
              type="radio"
              name={question.key}
              checked={answer?.type === ANSWER_TYPE.CUSTOM}
              onChange={handleCustomSelect}
              disabled={disabled}
            />
            <span>{question.customLabel || 'Ručni unos'}</span>
          </label>
        )}
      </div>

      {question.allowCustom && answer?.type === ANSWER_TYPE.CUSTOM && (
        <textarea
          className="contract-question-custom"
          value={answer.customText || ''}
          onChange={handleCustomText}
          placeholder={question.customPlaceholder || 'Unesi dogovor…'}
          rows={3}
          disabled={disabled}
        />
      )}
    </fieldset>
  )
}
