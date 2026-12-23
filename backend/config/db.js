import mongoose from 'mongoose'

// Fail straight away when MongoDB is down, instead of holding requests in a queue
mongoose.set('bufferCommands', false)

// Connect before the API starts listening; startup fails if MongoDB is unavailable.
export async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not set. Configure it in the backend environment.')
  }

  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000, // give up after 5 seconds
  })
  console.log('MongoDB connected')
}

export function isDBConnected() {
  // Mongoose uses readyState 1 to mean "connected"
  return mongoose.connection.readyState === 1
}
