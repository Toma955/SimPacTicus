import { apiRequest, getToken } from './client'

const EMPTY = { active: null, archived: [], drafts: [] }

export function getMyPosudbaStana() {
  return apiRequest('/api/posudba-stana/mine').catch(() => EMPTY)
}

export function createPosudbaStana(payload) {
  return apiRequest('/api/posudba-stana', {
    method: 'POST',
    body: payload,
  })
}

export async function fetchPosudbaStanaPdfBlob(publicId) {
  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`/api/posudba-stana/${publicId}/pdf`, { headers })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || `HTTP ${res.status}`)
  }
  return res.blob()
}
