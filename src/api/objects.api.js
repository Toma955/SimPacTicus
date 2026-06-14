import { apiRequest } from './client'

export function listMyObjects() {
  return apiRequest('/api/objects/mine')
}

export function createObject(payload) {
  return apiRequest('/api/objects', { method: 'POST', body: payload })
}

export function getObject(publicId) {
  return apiRequest(`/api/objects/${publicId}`)
}

export function removeObject(publicId) {
  return apiRequest(`/api/objects/${publicId}`, { method: 'DELETE' })
}
