import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { getErrorMessage, getFieldErrors } from '../services/api.js'
import '../styles/auth.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function RegisterPage() {
  const { notice, register, status } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', password: '' })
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
    const name = values.name.trim()
    const email = values.email.trim()
    const nextErrors = {}

    if (name.length < 2 || name.length > 100) {
      nextErrors.name = 'Your name must be between 2 and 100 characters.'
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (values.password.length < 8 || values.password.length > 128) {
      nextErrors.password = 'Your password must be between 8 and 128 characters.'
    }
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await register({ name, email, password: values.password })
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
      <section className="auth-card card" aria-labelledby="register-title">
        <div className="auth-brand">
          <img src="/favicon.svg" alt="" width="34" height="34" />
          <span>CreditWise</span>
        </div>
        <h1 id="register-title">Create your account</h1>
        <p className="auth-intro">Your profile and progress are private to your account.</p>

        {notice && <p className="auth-notice" role="status">{notice}</p>}
        {formError && <p className="auth-error" role="alert">{formError}</p>}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="register-name">Name</label>
            <input
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'register-name-error' : undefined}
              disabled={isSubmitting || status === 'loading'}
              required
            />
            {errors.name && <p id="register-name-error" className="auth-field-error">{errors.name}</p>}
          </div>
          <div className="auth-field">
            <label htmlFor="register-email">Email address</label>
            <input
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'register-email-error' : undefined}
              disabled={isSubmitting || status === 'loading'}
              required
            />
            {errors.email && <p id="register-email-error" className="auth-field-error">{errors.email}</p>}
          </div>
          <div className="auth-field">
            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={values.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'register-password-error' : 'register-password-hint'}
              disabled={isSubmitting || status === 'loading'}
              required
            />
            {errors.password ? (
              <p id="register-password-error" className="auth-field-error">{errors.password}</p>
            ) : (
              <p id="register-password-hint" className="auth-field-hint">
                Use at least 8 characters.
              </p>
            )}
          </div>
          <button className="button auth-submit" type="submit" disabled={isSubmitting || status === 'loading'}>
            {isSubmitting ? 'Creating account…' : status === 'loading' ? 'Checking session…' : 'Create account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login" state={location.state}>Log in</Link>
        </p>
      </section>
    </main>
  )
}

export default RegisterPage
