const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const access = typeof window !== 'undefined' ? sessionStorage.getItem('invenzo-access-token') : null
  const headers = new Headers(init.headers)
  headers.set('Content-Type', 'application/json')
  if (access) headers.set('Authorization', `Bearer ${access}`)
  let response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers, credentials: 'include' })
  if (response.status === 401 && path !== '/api/auth/token/refresh/') {
    const refresh = await fetch(`${API_BASE_URL}/api/auth/token/refresh/`, { method: 'POST', credentials: 'include' })
    if (refresh.ok) {
      const refreshed = await refresh.json()
      sessionStorage.setItem('invenzo-access-token', refreshed.access)
      headers.set('Authorization', `Bearer ${refreshed.access}`)
      response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers, credentials: 'include' })
    }
  }
  if (!response.ok) throw new Error((await response.json().catch(() => ({}))).detail || 'Request failed')
  return response.status === 204 ? (undefined as T) : response.json()
}

export function saveAccessToken(token: string) { sessionStorage.setItem('invenzo-access-token', token) }
export function clearAccessToken() { sessionStorage.removeItem('invenzo-access-token') }
