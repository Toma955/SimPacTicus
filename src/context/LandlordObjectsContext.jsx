import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { OBJECT_LIMITS, OBJECT_STORAGE_KEY } from '../constants/objects'
import { CONTRACT_CREATION_PILOT } from '../constants/contractWizard'
import { ROLES } from '../constants/roles'
import * as objectsApi from '../api/objects.api'
import { prepareStanPayloadForApi } from '../utils/stanUpload'
import { useAuth } from './AuthContext'

const LandlordObjectsContext = createContext(null)

function readStoredObjects() {
  try {
    const raw = localStorage.getItem(OBJECT_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeStoredObjects(objects) {
  localStorage.setItem(OBJECT_STORAGE_KEY, JSON.stringify(objects))
}

export function clearPreviewObjects() {
  localStorage.removeItem(OBJECT_STORAGE_KEY)
}

export function LandlordObjectsProvider({ children }) {
  const { user, isPreview } = useAuth()
  const [objects, setObjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const isLandlord = user?.role === ROLES.IZNAJMLJIVAC
  const useLocalStorage = isPreview || !isLandlord

  useEffect(() => {
    if (!user || !isLandlord) {
      setObjects([])
      setLoading(false)
      return
    }

    if (isPreview) {
      setObjects(readStoredObjects())
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')
    objectsApi
      .listMyObjects()
      .then(({ objects: list }) => setObjects(list))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [user, isPreview, isLandlord])

  useEffect(() => {
    if (useLocalStorage) {
      writeStoredObjects(objects)
    }
  }, [objects, useLocalStorage])

  const addObject = useCallback(
    async (payload) => {
      if (objects.length >= OBJECT_LIMITS.MAX) return null

      if (isPreview) {
        const next = {
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          ...payload,
        }
        setObjects((prev) => [...prev, next])
        return next
      }

      const apiPayload = await prepareStanPayloadForApi(payload)
      const { object } = await objectsApi.createObject(apiPayload)
      setObjects((prev) => [...prev, object])
      return object
    },
    [objects.length, isPreview]
  )

  const removeObject = useCallback(
    async (id) => {
      if (isPreview) {
        setObjects((prev) => prev.filter((obj) => obj.id !== id))
        return
      }

      await objectsApi.removeObject(id)
      setObjects((prev) => prev.filter((obj) => obj.id !== id))
    },
    [isPreview]
  )

  const hasVerifiedObject = objects.some((obj) => obj.verificationStatus === 'approved')

  const value = useMemo(
    () => ({
      objects,
      objectCount: objects.length,
      canAddMore: objects.length < OBJECT_LIMITS.MAX,
      hasVerifiedObject,
      canCreateContract: CONTRACT_CREATION_PILOT
        ? objects.length >= OBJECT_LIMITS.MIN_FOR_CONTRACT
        : hasVerifiedObject,
      loading,
      error,
      addObject,
      removeObject,
    }),
    [objects, loading, error, addObject, removeObject, hasVerifiedObject]
  )

  return (
    <LandlordObjectsContext.Provider value={value}>{children}</LandlordObjectsContext.Provider>
  )
}

export function useLandlordObjects() {
  const ctx = useContext(LandlordObjectsContext)
  if (!ctx) {
    throw new Error('useLandlordObjects mora biti unutar LandlordObjectsProvider')
  }
  return ctx
}

export function useLandlordObjectsOptional() {
  return useContext(LandlordObjectsContext)
}
