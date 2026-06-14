import { BRAND_LOGO_ALT, BRAND_LOGO_SRC } from '../../constants/brand'

export default function BrandLogo({ size = 'md', showName: _showName, className = '' }) {
  return (
    <span className={`brand-logo-wrap brand-logo-wrap--${size} ${className}`.trim()}>
      <img
        src={BRAND_LOGO_SRC}
        alt={BRAND_LOGO_ALT}
        className="brand-logo-img"
        decoding="async"
      />
    </span>
  )
}
