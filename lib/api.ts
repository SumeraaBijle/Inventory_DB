const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'

function errorMessage(payload: unknown) {
  if (!payload || typeof payload !== 'object') return 'Request failed'
  const data = payload as Record<string, unknown>
  const detail = data.detail
  if (typeof detail === 'string' && detail.trim()) return detail
  if (Array.isArray(detail) && detail.length) return detail.map(String).join(' ')
  const parts = Object.values(data).flatMap(value => Array.isArray(value) ? value.map(String) : typeof value === 'string' ? [value] : [])
  return parts.filter(Boolean).join(' ') || 'Request failed'
}

export type AuthUser = { email?: string; first_name?: string; last_name?: string; given_name?: string; family_name?: string }

export class ApiUnavailableError extends Error {
  constructor() {
    super(`Cannot reach the API at ${API_BASE_URL}.`)
    this.name = 'ApiUnavailableError'
  }
}

export function completeSignIn(result: { access?: string; user?: AuthUser }) {
  if (!result.access) throw new Error('Sign-in did not return an application token.')
  saveAccessToken(result.access)
  sessionStorage.removeItem('fieldnote-auth-mode')
  sessionStorage.removeItem('fieldnote-demo-notice')
  const user = result.user
  if (user?.email) {
    const name = [user.given_name || user.first_name, user.family_name || user.last_name].filter(Boolean).join(' ').trim() || user.email
    sessionStorage.setItem('fieldnote-current-user', JSON.stringify({ name, email: user.email }))
  }
  window.location.replace('/dashboard')
}

export function startDemoSession(name = 'Demo User', email = 'demo@invenzo.local') {
  clearAccessToken()
  sessionStorage.setItem('fieldnote-current-user', JSON.stringify({ name, email }))
  sessionStorage.setItem('fieldnote-auth-mode', 'demo')
  sessionStorage.setItem('fieldnote-demo-notice', 'The API is unavailable; you are using local demo data.')
  window.location.replace('/dashboard')
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const access = typeof window !== 'undefined' ? sessionStorage.getItem('invenzo-access-token') : null
  const headers = new Headers(init.headers)
  headers.set('Content-Type', 'application/json')
  if (access) headers.set('Authorization', `Bearer ${access}`)
  let response: Response
  const requestPath = path.endsWith('/') ? path.slice(0, -1) : path
  try {
    response = await fetch(`${API_BASE_URL}${requestPath}`, { ...init, headers, credentials: 'include' })
  } catch (error) {
    if (error instanceof TypeError) throw new ApiUnavailableError()
    throw error
  }
  if ([502, 503, 504].includes(response.status)) throw new ApiUnavailableError()
  if (response.status === 500 && (await response.clone().text()).trim() === 'Internal Server Error') {
    throw new ApiUnavailableError()
  }
  const skipRefresh = /\/api\/auth\/(login|register|token\/refresh)\/?$/.test(path)
  if (response.status === 401 && !skipRefresh) {
    const refresh = await fetch(`${API_BASE_URL}/api/auth/token/refresh`, { method: 'POST', credentials: 'include' })
    if (refresh.ok) {
      const refreshed = await refresh.json()
      sessionStorage.setItem('invenzo-access-token', refreshed.access)
      headers.set('Authorization', `Bearer ${refreshed.access}`)
      response = await fetch(`${API_BASE_URL}${requestPath}`, { ...init, headers, credentials: 'include' })
    }
  }
  if (!response.ok) throw new Error(errorMessage(await response.json().catch(() => ({}))))
  return response.status === 204 ? (undefined as T) : response.json()
}

export function saveAccessToken(token: string) { sessionStorage.setItem('invenzo-access-token', token) }
export function clearAccessToken() { sessionStorage.removeItem('invenzo-access-token') }
