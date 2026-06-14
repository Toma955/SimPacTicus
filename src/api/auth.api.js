import { apiRequest } from './client'

export function register(payload) {
  return apiRequest('/api/auth/register', { method: 'POST', body: payload })
}

export function login(payload) {
  return apiRequest('/api/auth/login', { method: 'POST', body: payload })
}

export function getMe() {
  return apiRequest('/api/auth/me')
}

export function getAuthProviders() {
  return apiRequest('/api/auth/providers')
}

export { getRegisterOptions } from './catalog.api'

export function getRoles() {
  return apiRequest('/api/system/roles')
}

export function getArchitecture() {
  return apiRequest('/api/system/architecture')
}
