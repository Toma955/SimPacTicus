import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../constants/roles'
import { useLandlordObjectsOptional } from '../../context/LandlordObjectsContext'
import PreContractFlow from '../../components/contracts/pre-contract/PreContractFlow'
import ContractsPanel from '../../components/contracts/ContractsPanel'
import RoommateAgreementPanel from '../../components/agreements/RoommateAgreementPanel'
import DocumentTabs from '../../components/documents/DocumentTabs'
import PotvrdePanel from '../../components/documents/PotvrdePanel'
import RacuniPanel from '../../components/documents/RacuniPanel'
import PlatformContractPanel from '../../components/legal/PlatformContractPanel'
import FamilyAgreementPanel from '../../components/agreements/FamilyAgreementPanel'
import PosudbaStanaPanel from '../../components/agreements/PosudbaStanaPanel'
import { CONTRACT_CREATION_PILOT } from '../../constants/contractWizard'
import { CONTRACT_TYPES } from '../../constants/contractTypes'
import { useDocumentTabs } from '../../hooks/useDocumentTabs'
import { useContracts, useShowContracts } from '../../hooks/useContracts'
import ContractTemplatePanel from '../../components/contracts/ContractTemplatePanel'

export default function DokumentiPage() {
  const { user } = useAuth()
  const { tabs: documentTabs } = useDocumentTabs()
  const [searchParams, setSearchParams] = useSearchParams()
  const landlordObjects = useLandlordObjectsOptional()
  const { active, archived, loading, hasActive, refetch } = useContracts()
  const showDocuments = useShowContracts(user.role)

  const canCreateContract =
    user.role === ROLES.IZNAJMLJIVAC &&
    (CONTRACT_CREATION_PILOT ||
      (landlordObjects?.objects?.some((o) => o.verificationStatus === 'approved') ?? false))

  const initialTab = documentTabs.some((t) => t.id === searchParams.get('tab'))
    ? searchParams.get('tab')
    : 'ugovori'
  const [activeTab, setActiveTab] = useState(initialTab)
  const [platformContractOpen, setPlatformContractOpen] = useState(
    searchParams.get('platform') === '1'
  )
  const [showContractWizard, setShowContractWizard] = useState(false)
  const [najamTemplateOpen, setNajamTemplateOpen] = useState(false)

  const potvrde = []
  const racuni = []

  const activeTabMeta = documentTabs.find((t) => t.id === activeTab)
  const isContractHolder = !!active?.isHolder

  useEffect(() => {
    if (searchParams.get('platform') === '1') {
      setActiveTab('ugovori')
      setPlatformContractOpen(true)
    }
  }, [searchParams])

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    const next = new URLSearchParams(searchParams)
    if (tabId === 'ugovori') {
      next.set('tab', tabId)
    } else {
      next.delete('tab')
      next.delete('platform')
      setPlatformContractOpen(false)
    }
    setSearchParams(next, { replace: true })
  }

  const handlePlatformContractOpenChange = (open) => {
    setPlatformContractOpen(open)
    const next = new URLSearchParams(searchParams)
    next.set('tab', 'ugovori')
    if (open) {
      next.set('platform', '1')
    } else {
      next.delete('platform')
    }
    setSearchParams(next, { replace: true })
  }

  return (
    <section className="dashboard-page">
      <h1 className="sr-only">Dokumenti</h1>

      {showDocuments ? (
        <>
          <DocumentTabs
            tabs={documentTabs}
            activeTab={activeTab}
            onChange={handleTabChange}
          />

          {activeTabMeta && (
            <p className="document-tab-desc muted">{activeTabMeta.description}</p>
          )}

          {activeTab === 'ugovori' && (
            <div className="document-section">
              <PlatformContractPanel
                open={platformContractOpen}
                onOpenChange={handlePlatformContractOpenChange}
              />

              <FamilyAgreementPanel
                role={user.role}
                canCreate={user.role === ROLES.IZNAJMLJIVAC}
              />

              <PosudbaStanaPanel
                role={user.role}
                canCreate={user.role === ROLES.IZNAJMLJIVAC}
              />

              {(user.role === ROLES.IZNAJMLJIVAC || user.role === ROLES.KORISNIK) && (
                <ContractTemplatePanel
                  embedded
                  typeId={CONTRACT_TYPES.NAJAM}
                  title="Ugovor o najmu stambene nekretnine (v0.1 nacrt)"
                  open={najamTemplateOpen}
                  onOpenChange={setNajamTemplateOpen}
                />
              )}

              {showContractWizard ? (
                <PreContractFlow
                  onComplete={() => {
                    setShowContractWizard(false)
                    refetch()
                  }}
                  onCancel={() => setShowContractWizard(false)}
                />
              ) : (
                <ContractsPanel
                  active={active}
                  archived={archived}
                  loading={loading}
                  role={user.role}
                  compact
                  canCreateContract={canCreateContract}
                  onCreateContract={() => setShowContractWizard(true)}
                />
              )}
            </div>
          )}

          {activeTab === 'sporazumi' && (
            <div className="document-section">
              <RoommateAgreementPanel
                role={user.role}
                hasMainContract={hasActive}
                isContractHolder={isContractHolder}
                activeContract={active}
                holderName={user.fullName}
              />
            </div>
          )}

          {activeTab === 'potvrde' && (
            <div className="document-section">
              <PotvrdePanel items={potvrde} />
            </div>
          )}

          {activeTab === 'racuni' && (
            <div className="document-section">
              <RacuniPanel items={racuni} />
            </div>
          )}
        </>
      ) : (
        <div className="page-alert page-alert--info">
          Pregled dokumenata nije dostupan za tvoju ulogu.
        </div>
      )}
    </section>
  )
}
