import { getToken } from './client'

async function parseUploadResponse(res) {
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`)
  }
  return data
}

export function uploadMediaFile(file, category = 'document') {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('category', category)

  const headers = {}
  const token = getToken()
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  return fetch('/api/media/upload', {
    method: 'POST',
    headers,
    body: formData,
  }).then(parseUploadResponse)
}
