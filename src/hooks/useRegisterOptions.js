import { useEffect, useState } from 'react'
import { getRegisterOptions } from '../api/catalog.api'
import {
  GENDER_AT_BIRTH_OPTIONS,
  PRIVATE_REGISTER_ROLES,
  REGISTRATION_TYPE_OPTIONS,
} from '../constants/register'
import { ROLE_LABELS } from '../constants/roles'
import { LEGAL_ENTITY_GROUPS } from '../constants/legalEntityTypes'

const DEFAULT_OPTIONS = {
  registrationTypes: REGISTRATION_TYPE_OPTIONS,
  privateRoles: PRIVATE_REGISTER_ROLES.map((role) => ({
    id: role,
    label: ROLE_LABELS[role] || role,
    description: null,
  })),
  genderOptions: GENDER_AT_BIRTH_OPTIONS,
  legalEntityGroups: LEGAL_ENTITY_GROUPS,
}

export function useRegisterOptions() {
  const [options, setOptions] = useState(DEFAULT_OPTIONS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    getRegisterOptions()
      .then((data) => {
        if (!active) return
        setOptions({
          registrationTypes: data.registrationTypes || DEFAULT_OPTIONS.registrationTypes,
          privateRoles: data.privateRoles || DEFAULT_OPTIONS.privateRoles,
          genderOptions: data.genderOptions || DEFAULT_OPTIONS.genderOptions,
          legalEntityGroups:
            data.legalEntityTypes?.groups || DEFAULT_OPTIONS.legalEntityGroups,
        })
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { options, loading }
}
