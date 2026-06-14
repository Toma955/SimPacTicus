import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import * as authApi from '../api/auth.api'
import { clearToken, getToken, setToken } from '../api/client'
import { clearPreviewObjects } from './LandlordObjectsContext'
import {
  getPreviewToken,
  getPreviewUser,
  getPreviewUserByToken,
  isPreviewToken,
} from '../constants/previewAuth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (!token) {
      setLoading(false)
      return
    }

    if (isPreviewToken(token)) {
      setUser(getPreviewUserByToken(token))
      setLoading(false)
      return
    }

    authApi
      .getMe()
      .then(({ user }) => setUser(user))
      .catch(() => clearToken())
      .finally(() => setLoading(false))
  }, [])

  const login = async (payload) => {
    const { user, token } = await authApi.login(payload)
    setToken(token)
    setUser(user)
    return user
  }

  const register = async (payload) => {
    const { user, token } = await authApi.register(payload)
    setToken(token)
    setUser(user)
    return user
  }

  const logout = () => {
    clearPreviewObjects()
    clearToken()
    setUser(null)
  }

  const previewLogin = (role) => {
    const previewUser = getPreviewUser(role)
    if (!previewUser) return null
    setToken(getPreviewToken(role))
    setUser(previewUser)
    return previewUser
  }

  const refreshUser = async () => {
    const { user: nextUser } = await authApi.getMe()
    setUser(nextUser)
    return nextUser
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      previewLogin,
      refreshUser,
      isAuthenticated: !!user,
      isPreview: !!user?.isPreview,
    }),
    [user, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth mora biti unutar AuthProvider')
  return ctx
}
