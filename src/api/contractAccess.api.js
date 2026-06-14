import { apiRequest } from './client'

export function getContractAccessConfig() {
  return apiRequest('/api/contract-access/config')
}

export function startContractAccessSession({ objectPublicId }) {
  return apiRequest('/api/contract-access/sessions', {
    method: 'POST',
    body: { objectPublicId },
  })
}

export function saveContractCondition(sessionPublicId, conditionSnapshot) {
  return apiRequest(`/api/contract-access/sessions/${sessionPublicId}/condition`, {
    method: 'POST',
    body: { conditionSnapshot },
  })
}

export function submitContractAttestation(sessionPublicId, payload) {
  return apiRequest(`/api/contract-access/sessions/${sessionPublicId}/attestation`, {
    method: 'POST',
    body: payload,
  })
}

export function payContractAccess(sessionPublicId, { provider }) {
  return apiRequest(`/api/contract-access/sessions/${sessionPublicId}/pay`, {
    method: 'POST',
    body: { provider },
  })
}

export function getContractAccessSession(sessionPublicId) {
  return apiRequest(`/api/contract-access/sessions/${sessionPublicId}`)
}
