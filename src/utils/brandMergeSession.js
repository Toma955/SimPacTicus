const BRAND_MERGE_SESSION_KEY = 'simpacticus-brand-merge-v2'

export function hasSeenBrandMerge() {
  try {
    return sessionStorage.getItem(BRAND_MERGE_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export function markBrandMergeSeen() {
  try {
    sessionStorage.setItem(BRAND_MERGE_SESSION_KEY, '1')
  } catch {
    /* ignore */
  }
}
