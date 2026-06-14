import { apiRequest } from './client'

export function getMyAgency() {
  return apiRequest('/api/agency/me')
}
