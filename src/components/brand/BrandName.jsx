import BrandLogo from './BrandLogo'

export default function BrandName({ size = 'md', showName = true, className = '' }) {
  return <BrandLogo size={size} showName={showName} className={className} />
}
