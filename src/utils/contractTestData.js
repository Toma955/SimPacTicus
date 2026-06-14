import { ANSWER_TYPE } from '../constants/contractWizard'

/** Demo stan za pilot pregled wizarda bez registriranog stana */
export const DEMO_CONTRACT_OBJECT = {
  id: 'obj_demo_preview',
  name: 'Demo stan 55 m² — Ilica 42',
  address: 'Ilica 42',
  city: 'Zagreb',
  county: 'Grad Zagreb',
  country: 'Hrvatska',
  verificationStatus: 'approved',
}

/** Popuni sve odgovore za brzi pregled klauzula u sekciji 7 */
export function getDemoContractAnswers() {
  return {
    contract_subject: {
      type: ANSWER_TYPE.OPTION,
      optionId: 'standard_rental',
      customText: '',
    },
    contract_duration: {
      type: ANSWER_TYPE.OPTION,
      optionId: 'fixed_12m',
      customText: '',
    },
    rent_payment: {
      type: ANSWER_TYPE.OPTION,
      optionId: 'monthly_advance',
      customText: '',
    },
    deposit_type: {
      type: ANSWER_TYPE.OPTION,
      optionId: 'one_month',
      customText: '',
    },
    utilities_split: {
      type: ANSWER_TYPE.OPTION,
      optionId: 'tenant_all',
      customText: '',
    },
    party_obligations: {
      type: ANSWER_TYPE.OPTION,
      optionId: 'standard',
      customText: '',
    },
    termination_terms: {
      type: ANSWER_TYPE.OPTION,
      optionId: 'notice_30',
      customText: '',
    },
  }
}
