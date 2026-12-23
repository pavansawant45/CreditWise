import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import {
  createCsrfToken,
  getAuthCookieOptions,
  getAuthCookieName,
  getCsrfCookieName,
  getCsrfCookieOptions,
  getJwtSecret,
} from '../utils/authConfig.js'

const SALT_ROUNDS = 12
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function createAuthToken(user) {
  const options = {
    algorithm: 'HS256',
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  }

  if (process.env.JWT_ISSUER) {
    options.issuer = process.env.JWT_ISSUER
  }
  if (process.env.JWT_AUDIENCE) {
    options.audience = process.env.JWT_AUDIENCE
  }

  return jwt.sign(
    {
      sub: user._id.toString(),
    },
    getJwtSecret(),
    options,
  )
}

function formatUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  }
}

function setRefreshedCsrfToken(res) {
  const csrfToken = createCsrfToken()
  res.cookie(getCsrfCookieName(), csrfToken, getCsrfCookieOptions())
  return csrfToken
}

export async function register(req, res) {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : ''
  const email =
    typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : ''
  const password = typeof req.body?.password === 'string' ? req.body.password : ''

  const errors = {}
  if (name.length < 2) {
    errors.name = 'Enter your name.'
  } else if (name.length > 100) {
    errors.name = 'Your name must be 100 characters or less.'
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.'
  } else if (email.length > 254) {
    errors.email = 'Your email address is too long.'
  }
  if (password.length < 8) {
    errors.password = 'Your password must be at least 8 characters.'
  } else if (password.length > 128) {
    errors.password = 'Your password must be 128 characters or less.'
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      message: 'Some registration details are not valid.',
      errors,
    })
  }

  const existingUser = await User.findOne({ email })
  if (existingUser) {
    return res.status(409).json({
      message: 'An account with this email already exists.',
      errors: { email: 'Use a different email address.' },
    })
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)

  let user
  try {
    user = await User.create({ name, email, passwordHash })
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({
        message: 'An account with this email already exists.',
        errors: { email: 'Use a different email address.' },
      })
    }
    throw error
  }

  const token = createAuthToken(user)
  const csrfToken = setRefreshedCsrfToken(res)

  res.cookie(getAuthCookieName(), token, getAuthCookieOptions())
  res.status(201).json({ user: formatUser(user), csrfToken })
}

export async function login(req, res) {
  const email =
    typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : ''
  const password = typeof req.body?.password === 'string' ? req.body.password : ''

  if (!email || !password) {
    return res.status(400).json({
      message: 'Enter your email address and password.',
      errors: {
        email: !email ? 'Enter your email address.' : undefined,
        password: !password ? 'Enter your password.' : undefined,
      },
    })
  }

  const user = await User.findOne({ email }).select('+passwordHash')
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: 'Incorrect email address or password.' })
  }

  const token = createAuthToken(user)
  const csrfToken = setRefreshedCsrfToken(res)
  res.cookie(getAuthCookieName(), token, getAuthCookieOptions())
  res.json({ user: formatUser(user), csrfToken })
}

export function logout(_req, res) {
  const authCookieOptions = { ...getAuthCookieOptions() }
  delete authCookieOptions.maxAge
  res.clearCookie(getAuthCookieName(), authCookieOptions)

  const csrfCookieOptions = { ...getCsrfCookieOptions() }
  delete csrfCookieOptions.maxAge
  res.clearCookie(getCsrfCookieName(), csrfCookieOptions)

  res.json({ message: 'Logged out.' })
}

export function getCurrentUser(req, res) {
  res.json({ user: req.user })
}
