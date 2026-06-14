import { useCallback, useEffect, useState } from 'react'
import { getMyContracts } from '../api/contracts.api'

export function useContracts() {
  const [data, setData] = useState({ active: null, archived: [], pending: [] })
  const [loading, setLoading] = useState(true)

  const refetch = useCallback(() => {
    setLoading(true)
    return getMyContracts()
      .then(setData)
      .catch(() => setData({ active: null, archived: [], pending: [] }))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    refetch()
  }, [refetch])

  return { ...data, loading, hasActive: !!data.active, refetch }
}

export function useShowContracts(role) {
  return role === 'korisnik' || role === 'iznajmljivac' || role === 'agent'
}
