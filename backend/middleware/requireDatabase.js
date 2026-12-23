import { isDBConnected } from '../config/db.js'

// Users see this message, so it avoids technical words.
// The reason for the failure is logged by config/db.js.
export const DATABASE_ERROR_MESSAGE =
  'Your saved details are not available right now. Please try again in a few minutes.'

// Stops a request early when MongoDB is not connected
export function requireDatabase(req, res, next) {
  if (!isDBConnected()) {
    return res.status(503).json({ message: DATABASE_ERROR_MESSAGE })
  }
  next()
}
