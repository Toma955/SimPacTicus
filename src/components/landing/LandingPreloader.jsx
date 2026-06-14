import BrandLogo from '../brand/BrandLogo'
import BrandMergeTitle from '../brand/BrandMergeTitle'
import { useDevice } from '../../context/DeviceContext'

export default function LandingPreloader() {
  const { deviceLabel, isReady } = useDevice()

  return (
    <div className="preloader" role="status" aria-live="polite" aria-label="Učitavanje">
      <div className="preloader-inner">
        <BrandLogo size="xl" className="preloader-brand" showName={false} />
        <BrandMergeTitle className="preloader-brand-merge" size="xl" markSeen={false} />
        <div className="preloader-bar">
          <div className="preloader-bar-fill" />
        </div>
        <p className="preloader-text">
          {isReady
            ? 'Pokrećemo landing stranicu...'
            : `Prepoznajemo ${deviceLabel} i prilagođavamo iskustvo...`}
        </p>
      </div>
    </div>
  )
}
