import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../constants/roles'
import ObjectsPanel from '../../components/objects/ObjectsPanel'

export default function ObjektiPage() {
  const { user } = useAuth()
  const isLandlord = user.role === ROLES.IZNAJMLJIVAC

  return (
    <section className="dashboard-page">
      <h1 className="sr-only">Objekti</h1>

      {isLandlord ? (
        <ObjectsPanel />
      ) : (
        <div className="page-alert page-alert--info">
          Upravljanje objektima dostupno je stanodavcima nakon registracije stana.
        </div>
      )}
    </section>
  )
}
