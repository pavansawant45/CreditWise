import {
  createCsrfToken,
  isValidCsrfToken,
  getCsrfCookieName,
  getCsrfCookieOptions,
} from '../utils/authConfig.js'

export function getCsrfToken(_req, res) {
  const csrfToken = createCsrfToken()
  res.cookie(getCsrfCookieName(), csrfToken, getCsrfCookieOptions())
  res.json({ csrfToken })
}

export function csrfProtect(req, res, next) {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    return next()
  }

  const cookieToken = req.cookies?.[getCsrfCookieName()]
  const headerToken = req.get('X-CSRF-Token')

  if (
    !headerToken ||
    !cookieToken ||
    headerToken !== cookieToken ||
    !isValidCsrfToken(cookieToken)
  ) {
    return res.status(403).json({
      message: 'The request was rejected. Refresh the page and try again.',
    })
  }

  next()
}
