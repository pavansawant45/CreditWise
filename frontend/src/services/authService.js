import api, { ensureCsrfToken, setCsrfToken } from './api.js'

export async function getCurrentUser() {
  const response = await api.get('/auth/me')
  return response.data.user
}

export async function register(details) {
  await ensureCsrfToken()
  const response = await api.post('/auth/register', details)
  setCsrfToken(response.data.csrfToken)
  return response.data
}

export async function login(credentials) {
  await ensureCsrfToken()
  const response = await api.post('/auth/login', credentials)
  setCsrfToken(response.data.csrfToken)
  return response.data
}

export async function logout() {
  try {
    await ensureCsrfToken()
    const response = await api.post('/auth/logout')
    return response.data
  } finally {
    setCsrfToken(null)
  }
}
