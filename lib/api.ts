import { API_BASE_URL } from '@/lib/constants'

export async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`
  const headers = new Headers((options?.headers as HeadersInit) ?? undefined)
  headers.set('Content-Type', 'application/json')

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(url, {
    ...options,
    headers
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`)
  }

  return response.json()
}

export async function authLogin(email: string, password: string) {
  return fetchAPI('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  })
}

export async function authRegister(username: string, email: string, password: string) {
  return fetchAPI('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, email, password })
  })
}

export async function fetchUserProfile() {
  return fetchAPI('/user/profile')
}

export async function fetchUserFiles() {
  return fetchAPI('/user/files')
}

export async function fetchPDFTools() {
  return fetchAPI('/pdf-tools/tools')
}

export async function fetchAITools() {
  return fetchAPI('/ai-tools/tools')
}

export async function fetchPricingPlans() {
  return fetchAPI('/payment/plans')
}
