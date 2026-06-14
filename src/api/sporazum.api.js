import { apiRequest, getToken } from './client'
import { isPreviewToken } from '../constants/previewAuth'
import { DEMO_SPORAZUM } from '../data/demoSporazum'

const EMPTY = { active: null, archived: [], drafts: [] }

export function getMySporazumi() {
  if (isPreviewToken(getToken())) {
    return Promise.resolve(DEMO_SPORAZUM)
  }
  return apiRequest('/api/sporazumi/mine').catch(() => EMPTY)
}

export function createRoommateAgreement(payload) {
  return apiRequest('/api/sporazumi', {
    method: 'POST',
    body: payload,
  })
}

export async function fetchRoommateAgreementPdfBlob(publicId) {
  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`/api/sporazumi/${publicId}/pdf`, { headers })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || `HTTP ${res.status}`)
  }
  return res.blob()
}
