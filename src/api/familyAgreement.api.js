import { apiRequest, getToken } from './client'

const EMPTY = { active: null, archived: [], drafts: [] }

export function getMyFamilyAgreements() {
  return apiRequest('/api/family-agreements/mine').catch(() => EMPTY)
}

export function createFamilyAgreement(payload) {
  return apiRequest('/api/family-agreements', {
    method: 'POST',
    body: payload,
  })
}

export async function fetchFamilyAgreementPdfBlob(publicId) {
  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`/api/family-agreements/${publicId}/pdf`, { headers })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || `HTTP ${res.status}`)
  }
  return res.blob()
}
