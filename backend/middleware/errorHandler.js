import mongoose from 'mongoose'
import { isDBConnected } from '../config/db.js'
import { DATABASE_ERROR_MESSAGE } from './requireDatabase.js'

// Runs when no route matched the request
export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` })
}

// Express recognises an error handler by its four parameters.
// Errors thrown in async controllers arrive here automatically (Express 5).
export function errorHandler(error, req, res, next) {
  // The data did not pass the rules in the Mongoose model
  if (error instanceof mongoose.Error.ValidationError) {
    const errors = {}
    for (const [field, details] of Object.entries(error.errors)) {
      errors[field] = details.message
    }
    return res.status(400).json({ message: 'Some details are not valid.', errors })
  }

  // The database connection was lost while handling the request
  const isDatabaseError = error instanceof mongoose.mongo.MongoNetworkError || !isDBConnected()
  if (isDatabaseError && !error.status) {
    console.error(`Database error: ${error.message}`)
    return res.status(503).json({ message: DATABASE_ERROR_MESSAGE })
  }

  const status = error.status || 500
  if (status >= 500) {
    console.error(error)
  }

  // Do not expose internal error details to the client
  res.status(status).json({
    message: status >= 500 ? 'Something went wrong. Please try again.' : error.message,
  })
}
