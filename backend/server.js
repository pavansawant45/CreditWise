import cors from 'cors'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import express from 'express'
import { connectDB } from './config/db.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import { authenticate } from './middleware/authenticate.js'
import { csrfProtect } from './middleware/csrf.js'
import { requireDatabase } from './middleware/requireDatabase.js'
import { getJwtSecret } from './utils/authConfig.js'
import authRoutes from './routes/authRoutes.js'
import healthRoutes from './routes/healthRoutes.js'
import historyRoutes from './routes/historyRoutes.js'
import profileRoutes from './routes/profileRoutes.js'
import recommendationRoutes from './routes/recommendationRoutes.js'

dotenv.config({ quiet: true })

const app = express()
const PORT = process.env.PORT || 5001

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'X-CSRF-Token'],
}))
app.use(express.json())
app.use(cookieParser())

// Routes. All except the health check need the database.
app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/profile', requireDatabase, authenticate, csrfProtect, profileRoutes)
app.use('/api/recommendations', requireDatabase, authenticate, csrfProtect, recommendationRoutes)
app.use('/api/history', requireDatabase, authenticate, csrfProtect, historyRoutes)

// These must come after the routes
app.use(notFound)
app.use(errorHandler)

async function startServer() {
  try {
    getJwtSecret()
    await connectDB()

    const server = app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`)
    })
    server.on('error', (error) => {
      console.error(`Could not start the server: ${error.message}`)
      process.exitCode = 1
    })
  } catch (error) {
    console.error(`Could not start the server: ${error.message}`)
    process.exitCode = 1
  }
}

startServer()
