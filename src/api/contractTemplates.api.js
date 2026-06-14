import { apiRequest, getToken } from './client'

export function getContractTemplates() {
  return apiRequest('/api/contract-templates')
}

export function getContractTemplate(typeId, { variant } = {}) {
  const query = variant ? `?variant=${encodeURIComponent(variant)}` : ''
  return apiRequest(`/api/contract-templates/${typeId}${query}`)
}

export function previewContractTemplate(typeId, { variables = {}, variant } = {}) {
  const query = variant ? `?variant=${encodeURIComponent(variant)}` : ''
  return apiRequest(`/api/contract-templates/${typeId}/preview${query}`, {
    method: 'POST',
    body: { variables },
  })
}

export async function fetchContractTemplatePdfBlob(typeId, { variables = {}, variant } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const query = variant ? `?variant=${encodeURIComponent(variant)}` : ''
  const hasVariables = variables && Object.keys(variables).length > 0

  const res = await fetch(`/api/contract-templates/${typeId}/pdf${query}`, {
    method: hasVariables ? 'POST' : 'GET',
    headers,
    body: hasVariables ? JSON.stringify({ variables }) : undefined,
  })

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || `HTTP ${res.status}`)
  }

  return res.blob()
}
