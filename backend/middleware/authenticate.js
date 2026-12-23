import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { getAuthCookieName, getJwtSecret } from '../utils/authConfig.js'

export async function authenticate(req, res, next) {
  const token = req.cookies?.[getAuthCookieName()]

  if (!token) {
    return res.status(401).json({ message: 'Please log in to continue.' })
  }

  try {
    const payload = jwt.verify(token, getJwtSecret(), {
      algorithms: ['HS256'],
      issuer: process.env.JWT_ISSUER || undefined,
      audience: process.env.JWT_AUDIENCE || undefined,
    })

    if (!payload.sub) {
      return res.status(401).json({ message: 'Please log in again.' })
    }

    const user = await User.findById(payload.sub).select('_id name email')
    if (!user) {
      return res.status(401).json({ message: 'Please log in again.' })
    }

    req.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
    }
    next()
  } catch (error) {
    if (error.status === 500) {
      return next(error)
    }

    if (
      error instanceof jwt.JsonWebTokenError ||
      error instanceof jwt.TokenExpiredError ||
      error instanceof jwt.NotBeforeError
    ) {
      return res.status(401).json({ message: 'Please log in again.' })
    }

    next(error)
  }
}
