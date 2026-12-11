
const API_BASE = 'http://localhost/nexora-server'

export async function api(path, options = {}) {
  const token = localStorage.getItem('nexora_token')

  const headers = {
    ...(options.body instanceof FormData
      ? {}
      : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok || data.success === false) {
    throw new Error(data.error || `Request failed (${response.status})`)
  }

  return data
}

export { API_BASE }
