import { useEffect } from 'react'
import {
  APP_NAME,
  BRAND_MERGE_DURATION_MS,
  BRAND_MERGE_DURATION_S,
  BRAND_MERGE_PARTS,
} from '../../theme'
import { markBrandMergeSeen } from '../../utils/brandMergeSession'

export default function BrandMergeTitle({
  className = '',
  size = 'lg',
  markSeen = true,
  onComplete,
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (markSeen) markBrandMergeSeen()
      onComplete?.()
    }, BRAND_MERGE_DURATION_MS)

    return () => window.clearTimeout(timer)
  }, [markSeen, onComplete])

  const [simphony, pacticum, ticus] = BRAND_MERGE_PARTS

  return (
    <div
      className={`brand-merge brand-merge--${size} ${className}`.trim()}
      style={{ '--brand-merge-duration': `${BRAND_MERGE_DURATION_S}s` }}
      role="img"
      aria-label={APP_NAME}
    >
      <p className="brand-merge-result">{APP_NAME}</p>

      <div className="brand-merge-track" aria-hidden="true">
        <span className="brand-merge-word">{simphony}</span>
        <span className="brand-merge-word">{pacticum}</span>
        <span className="brand-merge-word">{ticus}</span>
      </div>
    </div>
  )
}
