import { apiRequest, getToken } from './client'
import { isPreviewToken } from '../constants/previewAuth'
import {
  CONTRACT_SECTIONS,
  CONTRACT_QUESTIONS,
  CONTRACT_SECTION_COUNT,
} from '../constants/contractWizard'

const EMPTY_CONTRACTS = { active: null, archived: [], pending: [] }

export function getMyContracts() {
  if (isPreviewToken(getToken())) {
    return Promise.resolve(EMPTY_CONTRACTS)
  }
  return apiRequest('/api/contracts/mine')
}

export function getContractQuestionnaire() {
  if (isPreviewToken(getToken())) {
    return Promise.resolve({
      sections: CONTRACT_SECTIONS,
      questions: CONTRACT_QUESTIONS,
      sectionCount: CONTRACT_SECTION_COUNT,
    })
  }
  return apiRequest('/api/contracts/questionnaire')
}

export function previewContract({ answers, objectPublicId }) {
  if (isPreviewToken(getToken())) {
    return Promise.resolve({ articles: [], clauses: [] })
  }
  return apiRequest('/api/contracts/preview', {
    method: 'POST',
    body: { answers, objectPublicId },
  })
}

export function createContractDraft(payload) {
  return apiRequest('/api/contracts/draft', { method: 'POST', body: payload })
}

export function finalizeContractDraft(publicId, payload) {
  return apiRequest(`/api/contracts/draft/${publicId}/finalize`, {
    method: 'POST',
    body: payload,
  })
}

export function getContractDocumentPackage(publicId) {
  return apiRequest(`/api/contracts/${publicId}/document-package`)
}
