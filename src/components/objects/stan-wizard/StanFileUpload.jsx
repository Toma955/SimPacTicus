import { formatFileSize } from '../../../utils/stanFiles'

export default function StanFileUpload({
  inputId,
  title,
  description,
  accept,
  formatLabels = {},
  document,
  onSelect,
  onRemove,
  disabled,
  error,
  optional = false,
  cta,
  compact = false,
}) {
  const badge = optional ? 'Opcionalno' : document ? 'Učitano' : null

  return (
    <div className={`ownership-upload ${compact ? 'ownership-upload--compact' : ''}`}>
      <div className="ownership-upload-header">
        <div>
          <p className="ownership-upload-title">{title}</p>
          {description && <p className="muted ownership-upload-desc">{description}</p>}
        </div>
        {badge && (
          <span className={`ownership-upload-badge ${optional && !document ? 'ownership-upload-badge--muted' : ''}`}>
            {badge}
          </span>
        )}
      </div>

      {!document ? (
        <label
          htmlFor={inputId}
          className={`ownership-upload-drop ${compact ? 'ownership-upload-drop--compact' : ''} ${disabled ? 'ownership-upload-drop--disabled' : ''}`}
        >
          <span className="ownership-upload-icon">{compact ? '📷' : '↑'}</span>
          <span className="ownership-upload-cta">{cta}</span>
          {!compact && (
            <span className="muted ownership-upload-formats">
              {accept.replace(/\./g, '').toUpperCase().replace(/,/g, ' · ')}
            </span>
          )}
          <input
            id={inputId}
            type="file"
            accept={accept}
            className="ownership-upload-input"
            disabled={disabled}
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) onSelect(file)
              e.target.value = ''
            }}
          />
        </label>
      ) : (
        <div className={`ownership-upload-file ${compact ? 'ownership-upload-file--compact' : ''}`}>
          <div className="ownership-upload-file-info">
            <span className="ownership-upload-file-name">{document.name}</span>
            <span className="muted ownership-upload-file-meta">
              {formatFileSize(document.size)}
              {document.mimeType && ` · ${formatLabels[document.mimeType] || document.mimeType}`}
            </span>
          </div>
          <div className="ownership-upload-file-actions">
            <label htmlFor={`${inputId}-replace`} className="btn btn-outline btn-sm">
              Zamijeni
              <input
                id={`${inputId}-replace`}
                type="file"
                accept={accept}
                className="ownership-upload-input"
                disabled={disabled}
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) onSelect(file)
                  e.target.value = ''
                }}
              />
            </label>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onRemove} disabled={disabled}>
              Ukloni
            </button>
          </div>
        </div>
      )}

      {error && <p className="form-error">{error}</p>}
    </div>
  )
}
