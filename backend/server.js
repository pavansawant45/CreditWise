import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { connectDB } from './config/db.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import { requireDatabase } from './middleware/requireDatabase.js'
import healthRoutes from './routes/healthRoutes.js'
import historyRoutes from './routes/historyRoutes.js'
import profileRoutes from './routes/profileRoutes.js'
import recommendationRoutes from './routes/recommendationRoutes.js'

dotenv.config({ quiet: true })

const app = express()
const PORT = process.env.PORT || 5001

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

// Routes. All except the health check need the database.
app.use('/api/health', healthRoutes)
app.use('/api/profile', requireDatabase, profileRoutes)
app.use('/api/recommendations', requireDatabase, recommendationRoutes)
app.use('/api/history', requireDatabase, historyRoutes)

// These must come after the routes
app.use(notFound)
app.use(errorHandler)

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Could not start the server: ${error.message}`)
    process.exit(1)
  }
  console.log(`Server running at http://localhost:${PORT}`)
})

connectDB()
