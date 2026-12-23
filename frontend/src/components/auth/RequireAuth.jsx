import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { getErrorMessage } from '../../services/api.js'
import { useAuth } from '../../context/useAuth.js'

function RequireAuth() {
  const { status, initializationError, retryInitialization } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return (
      <main className="auth-state">
        <p role="status">Checking your account…</p>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="auth-state">
        <section className="auth-state-card card">
          <h1>CreditWise is unavailable</h1>
          <p>{getErrorMessage(initializationError)}</p>
          <button className="button" type="button" onClick={retryInitialization}>
            Try again
          </button>
        </section>
      </main>
    )
  }

  if (status !== 'authenticated') {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export default RequireAuth
