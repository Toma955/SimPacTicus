import { apiRequest } from './client'
import { LEGAL_ENTITY_GROUPS } from '../constants/legalEntityTypes'
import {
  GENDER_AT_BIRTH_OPTIONS,
  REGISTRATION_TYPE_OPTIONS,
  PRIVATE_REGISTER_ROLES,
} from '../constants/register'
import { ROLE_LABELS } from '../constants/roles'
import { CONTRACT_TYPE_LABELS, CONTRACT_TYPES } from '../constants/contractTypes'
import { DOCUMENT_TABS } from '../constants/documents'

const EMPTY = { groups: LEGAL_ENTITY_GROUPS }

const FALLBACK_REGISTER_OPTIONS = {
  registrationTypes: REGISTRATION_TYPE_OPTIONS,
  privateRoles: PRIVATE_REGISTER_ROLES.map((role) => ({
    id: role,
    label: ROLE_LABELS[role] || role,
    description: null,
  })),
  businessRole: {
    id: 'agent',
    label: ROLE_LABELS.agent,
    description: null,
  },
  genderOptions: GENDER_AT_BIRTH_OPTIONS,
  legalEntityTypes: EMPTY,
}

const FALLBACK_CONTRACT_TYPES = {
  contractTypes: Object.values(CONTRACT_TYPES).map((id) => ({
    id,
    label: CONTRACT_TYPE_LABELS[id],
    description: null,
  })),
}

export function getLegalEntityTypes() {
  return apiRequest('/api/catalog/legal-entity-types').catch(() => EMPTY)
}

export function getRegisterOptions() {
  return apiRequest('/api/catalog/register-options').catch(() => FALLBACK_REGISTER_OPTIONS)
}

export function getContractTypes() {
  return apiRequest('/api/catalog/contract-types').catch(() => FALLBACK_CONTRACT_TYPES)
}

export function getDocumentTabs() {
  return apiRequest('/api/catalog/document-tabs').catch(() => ({ tabs: DOCUMENT_TABS }))
}

export function getAgencyMeta() {
  return apiRequest('/api/catalog/agency-meta').catch(() => null)
}
