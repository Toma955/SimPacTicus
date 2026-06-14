import { STAN_DOCUMENT } from '../../../utils/stanFiles'
import StanFileUpload from './StanFileUpload'

export default function OwnershipDocumentUpload({
  document,
  onSelect,
  onRemove,
  disabled,
  error,
}) {
  return (
    <StanFileUpload
      inputId="ownership-document-upload"
      title="Upload vlasničkog lista"
      description="Obavezno za verifikaciju. PDF, JPG ili PNG — max 10 MB."
      accept={STAN_DOCUMENT.ACCEPT}
      formatLabels={STAN_DOCUMENT.LABELS}
      document={document}
      onSelect={onSelect}
      onRemove={onRemove}
      disabled={disabled}
      error={error}
      cta="Odaberi datoteku vlasničkog lista"
    />
  )
}
