import { useEffect, useState } from 'react'
import { getDocumentTabs } from '../api/catalog.api'
import { DOCUMENT_TABS } from '../constants/documents'

export function useDocumentTabs() {
  const [tabs, setTabs] = useState(DOCUMENT_TABS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    getDocumentTabs()
      .then((data) => {
        if (active && data?.tabs?.length) {
          setTabs(data.tabs)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { tabs, loading }
}
