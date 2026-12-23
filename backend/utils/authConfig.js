import crypto from 'node:crypto'

export function getAuthCookieName() {
  return process.env.AUTH_COOKIE_NAME || 'creditwise_auth'
}

export function getCsrfCookieName() {
  return process.env.CSRF_COOKIE_NAME || 'creditwise_csrf'
}

export function getJwtSecret() {
  if (!process.env.JWT_SECRET?.trim()) {
    const error = new Error(
      'Server configuration error: JWT_SECRET is required in the backend environment.',
    )
    error.status = 500
    error.code = 'JWT_SECRET_MISSING'
    throw error
  }
  return process.env.JWT_SECRET
}

export function getCookieSettings() {
  const configuredSameSite = (process.env.COOKIE_SAME_SITE || '').toLowerCase()
  let sameSite

  if (['lax', 'strict', 'none'].includes(configuredSameSite)) {
    sameSite = configuredSameSite
  } else {
    sameSite = process.env.NODE_ENV === 'production' ? 'none' : 'lax'
  }

  const secure =
    process.env.NODE_ENV === 'production' ||
    process.env.COOKIE_SECURE === 'true' ||
    sameSite === 'none'

  const configuredMaxAge = Number(process.env.AUTH_COOKIE_MAX_AGE_MS)
  const authMaxAge =
    Number.isFinite(configuredMaxAge) && configuredMaxAge > 0
      ? configuredMaxAge
      : 60 * 60 * 1000

  return { sameSite, secure, authMaxAge }
}

export function getAuthCookieOptions() {
  const { sameSite, secure, authMaxAge } = getCookieSettings()
  return {
    httpOnly: true,
    secure,
    sameSite,
    maxAge: authMaxAge,
    path: '/',
  }
}

export function getCsrfCookieOptions() {
  const { sameSite, secure } = getCookieSettings()
  return {
    httpOnly: false,
    secure,
    sameSite,
    maxAge: 60 * 60 * 1000,
    path: '/',
  }
}

export function createCsrfToken() {
  const nonce = crypto.randomBytes(32).toString('hex')
  const signature = crypto
    .createHmac('sha256', getJwtSecret())
    .update(nonce)
    .digest('hex')
  return `${nonce}.${signature}`
}

export function isValidCsrfToken(token) {
  if (typeof token !== 'string') return false

  const parts = token.split('.')
  if (parts.length !== 2) return false

  const [nonce, signature] = parts
  if (!/^[a-f0-9]{64}$/.test(nonce) || !/^[a-f0-9]{64}$/.test(signature)) {
    return false
  }

  const expectedSignature = crypto
    .createHmac('sha256', getJwtSecret())
    .update(nonce)
    .digest('hex')

  const signatureBuffer = Buffer.from(signature, 'hex')
  const expectedBuffer = Buffer.from(expectedSignature, 'hex')

  return (
    signatureBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
  )
}
