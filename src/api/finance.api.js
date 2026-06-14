import { apiRequest, getToken } from './client'
import { isPreviewToken } from '../constants/previewAuth'

export function getFinancePlan() {
  if (isPreviewToken(getToken())) {
    return Promise.resolve(null)
  }
  return apiRequest('/api/finance/plan').catch(() => null)
}
