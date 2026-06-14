import { apiRequest, getToken } from './client'

export function getCurrentTerms() {
  return apiRequest('/api/legal/terms/current')
}

export function getTermsStatus() {
  return apiRequest('/api/legal/terms/status')
}

export function acceptTerms({ termsId, termsVersion }) {
  return apiRequest('/api/legal/terms/accept', {
    method: 'POST',
    body: { termsId, termsVersion },
  })
}

export function getTermsByAudience(audience) {
  return apiRequest(`/api/legal/terms/${audience}`)
}

export function fetchTermsPdfBlob() {
  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  return fetch('/api/legal/terms/pdf', { headers }).then(async (res) => {
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      throw new Error(data.error || `HTTP ${res.status}`)
    }
    return res.blob()
  })
}

export {
  getLegalEntityTypes,
  getRegisterOptions,
  getContractTypes,
  getDocumentTabs,
  getAgencyMeta,
} from './catalog.api'
