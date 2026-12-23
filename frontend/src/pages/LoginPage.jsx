import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { getErrorMessage, getFieldErrors } from '../services/api.js'
import '../styles/auth.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function LoginPage() {
  const { login, notice, status } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (status === 'authenticated') {
    return <Navigate to="/" replace />
  }

  function handleChange(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
    setErrors((current) => ({ ...current, [event.target.name]: '' }))
    setFormError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    const email = values.email.trim()

    if (!email || !EMAIL_PATTERN.test(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!values.password) {
      nextErrors.password = 'Enter your password.'
    }
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await login({ email, password: values.password })
      const requestedPath = location.state?.from?.pathname
      const destination =
        typeof requestedPath === 'string' &&
        requestedPath.startsWith('/') &&
        !requestedPath.startsWith('//')
          ? requestedPath
          : '/'
      navigate(destination, { replace: true })
    } catch (error) {
      setErrors(getFieldErrors(error))
      setFormError(getErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card card" aria-labelledby="login-title">
        <div className="auth-brand">
          <img src="/favicon.svg" alt="" width="34" height="34" />
          <span>CreditWise</span>
        </div>
        <h1 id="login-title">Welcome back</h1>
        <p className="auth-intro">Log in to view your financial profile and progress.</p>

        {notice && <p className="auth-notice" role="status">{notice}</p>}
        {formError && <p className="auth-error" role="alert">{formError}</p>}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              disabled={isSubmitting || status === 'loading'}
              required
            />
            {errors.email && <p id="login-email-error" className="auth-field-error">{errors.email}</p>}
          </div>
          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={values.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'login-password-error' : undefined}
              disabled={isSubmitting || status === 'loading'}
              required
            />
            {errors.password && <p id="login-password-error" className="auth-field-error">{errors.password}</p>}
          </div>
          <button className="button auth-submit" type="submit" disabled={isSubmitting || status === 'loading'}>
            {isSubmitting ? 'Logging in…' : status === 'loading' ? 'Checking session…' : 'Log in'}
          </button>
        </form>

        <p className="auth-switch">
          New to CreditWise? <Link to="/register" state={location.state}>Create an account</Link>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
