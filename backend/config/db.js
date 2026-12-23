import mongoose from 'mongoose'

const RETRY_DELAY = 10000 // 10 seconds

// Fail straight away when MongoDB is down, instead of holding requests in a queue
mongoose.set('bufferCommands', false)

// Connects to MongoDB. If it fails, the API keeps running and tries again later,
// so you can start MongoDB after the backend.
export async function connectDB() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is not set. Copy .env.example to .env first.')
    return
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // give up after 5 seconds
    })
    console.log('MongoDB connected')
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`)
    console.error('Check that MongoDB is running and MONGODB_URI is correct. Trying again soon.')
    setTimeout(connectDB, RETRY_DELAY)
  }
}

export function isDBConnected() {
  // Mongoose uses readyState 1 to mean "connected"
  return mongoose.connection.readyState === 1
}
