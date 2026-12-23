import FinancialProfile, { PROFILE_ID } from '../models/FinancialProfile.js'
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
  const { _id, ...fields } = snapshot.toObject()
  return {
    id: _id,
    ...fields,
    creditUtilization: calculateUtilization(fields.outstandingBalance, fields.totalCreditLimit),
  }
}

// GET /api/history
// Returns all snapshots, oldest first
export async function getHistory(req, res) {
  const snapshots = await ProfileSnapshot.find().sort({ createdAt: 1 })
  res.json({ history: snapshots.map(formatSnapshot) })
}

async function addSnapshot(profile) {
  // Skip the snapshot when nothing changed since the last one
  const latest = await ProfileSnapshot.findOne().sort({ createdAt: -1 })
  const isUnchanged = latest && SNAPSHOT_FIELDS.every((field) => latest[field] === profile[field])

  if (isUnchanged) {
    return { created: false, snapshot: latest }
  }

  const values = {}
  for (const field of SNAPSHOT_FIELDS) {
    values[field] = profile[field]
  }
  return { created: true, snapshot: await ProfileSnapshot.create(values) }
}

// POST /api/history
// Copies the saved profile into the history. The data comes from the database,
// not from the request, so the history always matches the profile.
export async function createSnapshot(req, res) {
  const profile = await FinancialProfile.findById(PROFILE_ID)

  if (!profile) {
    return res.status(404).json({ message: 'Save your financial profile first.' })
  }

  const { created, snapshot } = await runInOrder(() => addSnapshot(profile))

  res.status(created ? 201 : 200).json({ created, snapshot: formatSnapshot(snapshot) })
}
