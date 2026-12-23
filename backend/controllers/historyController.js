import FinancialProfile from '../models/FinancialProfile.js'
import ProfileSnapshot from '../models/ProfileSnapshot.js'
import { calculateUtilization } from '../utils/credit.js'
import { runInOrder } from '../utils/runInOrder.js'

const SNAPSHOT_FIELDS = [
  'creditScore',
  'totalCreditLimit',
  'outstandingBalance',
  'activeCreditAccounts',
  'missedPayments',
  'paymentStatus',
]

function formatSnapshot(snapshot) {
  const fields = snapshot.toObject()
  const id = fields._id
  delete fields._id
  delete fields.userId
  return {
    id,
    ...fields,
    creditUtilization: calculateUtilization(fields.outstandingBalance, fields.totalCreditLimit),
  }
}

// GET /api/history
// Returns all snapshots, oldest first
export async function getHistory(req, res) {
  const snapshots = await ProfileSnapshot.find({ userId: req.user.id }).sort({ createdAt: 1 })
  res.json({ history: snapshots.map(formatSnapshot) })
}

async function addSnapshot(userId, profile) {
  // Skip the snapshot when nothing changed since the last one
  const latest = await ProfileSnapshot.findOne({ userId }).sort({ createdAt: -1 })
  const isUnchanged = latest && SNAPSHOT_FIELDS.every((field) => latest[field] === profile[field])

  if (isUnchanged) {
    return { created: false, snapshot: latest }
  }

  const values = {}
  for (const field of SNAPSHOT_FIELDS) {
    values[field] = profile[field]
  }
  return {
    created: true,
    snapshot: await ProfileSnapshot.create({ ...values, userId }),
  }
}

// POST /api/history
// Copies the saved profile into the history. The data comes from the database,
// not from the request, so the history always matches the profile.
export async function createSnapshot(req, res) {
  const userId = req.user.id
  const profile = await FinancialProfile.findOne({ userId })

  if (!profile) {
    return res.status(404).json({ message: 'Save your financial profile first.' })
  }

  const { created, snapshot } = await runInOrder(() => addSnapshot(userId, profile))

  res.status(created ? 201 : 200).json({ created, snapshot: formatSnapshot(snapshot) })
}
