import axios from 'axios'

// One shared Axios instance, so the base URL is set in a single place
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  withCredentials: true,
})

let csrfToken = null
let csrfRefreshPromise = null

export function setCsrfToken(token) {
  csrfToken = typeof token === 'string' && token ? token : null
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('creditwise:csrf-token', { detail: csrfToken }))
  }
}

export async function refreshCsrfToken() {
  if (!csrfRefreshPromise) {
    csrfRefreshPromise = api
      .get('/auth/csrf')
      .then((response) => {
        const token = response.data?.csrfToken
        if (typeof token !== 'string' || !token) {
          throw new Error('The server did not provide a CSRF token.')
        }
        setCsrfToken(token)
        return token
      })
      .finally(() => {
        csrfRefreshPromise = null
      })
  }
  return csrfRefreshPromise
}

export async function ensureCsrfToken() {
  return csrfToken || refreshCsrfToken()
}

api.interceptors.request.use(async (config) => {
  const method = (config.method || 'get').toLowerCase()
  if (['post', 'put', 'patch', 'delete'].includes(method)) {
    const token = await ensureCsrfToken()
    if (typeof config.headers.set === 'function') {
      config.headers.set('X-CSRF-Token', token)
    } else {
      config.headers['X-CSRF-Token'] = token
    }
  }
  return config
})

// Our API always answers with JSON. Anything else (such as an HTML page from a
// wrong address) is treated as an error, so it is never mistaken for "no data".
api.interceptors.response.use((response) => {
  if (typeof response.data !== 'object') {
    throw new Error('The response did not come from the CreditWise API')
  }
  return response
}, async (error) => {
  const config = error.config
  const status = error.response?.status
  const message = error.response?.data?.message
  const method = (config?.method || 'get').toLowerCase()
  const isStateChanging = ['post', 'put', 'patch', 'delete'].includes(method)

  if (
    status === 403 &&
    message === 'The request was rejected. Refresh the page and try again.' &&
    config &&
    isStateChanging &&
    !config.csrfRetryAttempted
  ) {
    config.csrfRetryAttempted = true
    try {
      await refreshCsrfToken()
      return api.request(config)
    } catch (refreshError) {
      return Promise.reject(refreshError)
    }
  }

  const isAuthRequest = /\/auth(?:\/|$)/.test(config?.url || '')
  if (status === 401 && !isAuthRequest && typeof window !== 'undefined') {
    window.dispatchEvent(new Event('creditwise:session-expired'))
  }

  return Promise.reject(error)
})

// Turns an Axios error into a message we can show to the user.
// Our API always sends errors as { message }. If there is no message,
// the request never reached the API.
export function getErrorMessage(error) {
  return (
    error.response?.data?.message ||
    'CreditWise could not be reached. Check your internet connection, then try again in a few minutes.'
  )
}

// Messages for single form fields, sent when the API rejects a profile
export function getFieldErrors(error) {
  return error.response?.data?.errors ?? {}
}

export default api
