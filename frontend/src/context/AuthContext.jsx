import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  getCurrentUser,
  login as loginRequest,
  logout as logoutRequest,
  register as registerRequest,
} from '../services/authService.js'
import { getErrorMessage, refreshCsrfToken } from '../services/api.js'
import AuthContext from './authContext.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('loading')
  const [csrfToken, setCsrfTokenState] = useState(null)
  const [initializationError, setInitializationError] = useState(null)
  const [notice, setNotice] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    function handleCsrfToken(event) {
      setCsrfTokenState(event.detail)
    }

    window.addEventListener('creditwise:csrf-token', handleCsrfToken)
    return () => {
      window.removeEventListener('creditwise:csrf-token', handleCsrfToken)
    }
  }, [])

  useEffect(() => {
    let isCurrent = true

    async function initialize() {
      setStatus('loading')
      setInitializationError(null)

      try {
        const token = await refreshCsrfToken()
        if (isCurrent) setCsrfTokenState(token)
        const currentUser = await getCurrentUser()
        if (isCurrent) {
          setUser(currentUser)
          setStatus('authenticated')
        }
      } catch (error) {
        if (!isCurrent) return

        if (error.response?.status === 401) {
          setUser(null)
          setStatus('unauthenticated')
        } else {
          setUser(null)
          setInitializationError(error)
          setStatus('error')
        }
      }
    }

    initialize()
    return () => {
      isCurrent = false
    }
  }, [retryCount])

  useEffect(() => {
    function handleSessionExpired() {
      setUser(null)
      setStatus('unauthenticated')
    }

    window.addEventListener('creditwise:session-expired', handleSessionExpired)
    return () => {
      window.removeEventListener('creditwise:session-expired', handleSessionExpired)
    }
  }, [])

  const login = useCallback(async (credentials) => {
    setNotice('')
    const result = await loginRequest(credentials)
    setUser(result.user)
    setStatus('authenticated')
    setInitializationError(null)
    return result.user
  }, [])

  const register = useCallback(async (details) => {
    setNotice('')
    const result = await registerRequest(details)
    setUser(result.user)
    setStatus('authenticated')
    setInitializationError(null)
    return result.user
  }, [])

  const logout = useCallback(async () => {
    let logoutError
    try {
      await logoutRequest()
    } catch (error) {
      logoutError = error
    }

    setUser(null)
    setStatus('unauthenticated')
    setNotice(
      logoutError
        ? `You were signed out on this page, but the server could not confirm logout. ${getErrorMessage(logoutError)}`
        : '',
    )
  }, [])

  const retryInitialization = useCallback(() => {
    setRetryCount((count) => count + 1)
  }, [])

  const value = useMemo(
    () => ({
      user,
      status,
      csrfToken,
      initializationError,
      notice,
      login,
      register,
      logout,
      retryInitialization,
    }),
    [
      user,
      status,
      csrfToken,
      initializationError,
      notice,
      login,
      register,
      logout,
      retryInitialization,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
