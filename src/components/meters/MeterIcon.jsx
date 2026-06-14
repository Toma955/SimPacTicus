import { getMeterIconAlt, getMeterIconSrc } from '../../constants/meterIcons'

export default function MeterIcon({ type, className = '', size = 28, alt }) {
  const src = getMeterIconSrc(type)
  if (!src) return null

  return (
    <img
      src={src}
      alt={alt ?? getMeterIconAlt(type)}
      className={`meter-icon ${className}`.trim()}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
    />
  )
}
