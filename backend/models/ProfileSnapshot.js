import mongoose from 'mongoose'

// A copy of the profile at one moment, used to show progress over time.
// The values come from a saved profile, so they have already been validated.
const profileSnapshotSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    creditScore: { type: Number, default: null },
    totalCreditLimit: { type: Number, required: true },
    outstandingBalance: { type: Number, required: true },
    activeCreditAccounts: { type: Number, required: true },
    missedPayments: { type: Number, required: true },
    paymentStatus: { type: String, required: true },
  },
  // A snapshot never changes, so it only needs createdAt
  { timestamps: { createdAt: true, updatedAt: false }, versionKey: false },
)

profileSnapshotSchema.index({ userId: 1, createdAt: 1 })

export default mongoose.model('ProfileSnapshot', profileSnapshotSchema)
