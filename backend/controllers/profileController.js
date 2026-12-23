import FinancialProfile, { PROFILE_ID } from '../models/FinancialProfile.js'
import { calculateUtilization } from '../utils/credit.js'
import { runInOrder } from '../utils/runInOrder.js'

// Prepares a saved profile for the response and adds the calculated utilization
function formatProfile(profile) {
  const fields = profile.toObject()
  delete fields._id // fixed value, of no use to the frontend

  return {
    ...fields,
    creditUtilization: calculateUtilization(fields.outstandingBalance, fields.totalCreditLimit),
  }
}

// GET /api/profile
// Returns { profile: null } when nothing has been saved yet
export async function getProfile(req, res) {
  const profile = await FinancialProfile.findById(PROFILE_ID)
  res.json({ profile: profile ? formatProfile(profile) : null })
}

async function createOrUpdateProfile(body) {
  const existingProfile = await FinancialProfile.findById(PROFILE_ID)
  const profile = existingProfile ?? new FinancialProfile()

  // List the fields one by one, so nothing unexpected is saved.
  // A missing field becomes undefined and fails the "required" check.
  profile.set({
    creditScore: body.creditScore ?? null,
    totalCreditLimit: body.totalCreditLimit,
    outstandingBalance: body.outstandingBalance,
    activeCreditAccounts: body.activeCreditAccounts,
    missedPayments: body.missedPayments,
    paymentStatus: body.paymentStatus,
  })
  await profile.save()

  return { profile, isNew: !existingProfile }
}

// PUT /api/profile
// Creates the profile, or replaces the values of the existing one
export async function saveProfile(req, res) {
  const { profile, isNew } = await runInOrder(() => createOrUpdateProfile(req.body ?? {}))

  res.status(isNew ? 201 : 200).json({ profile: formatProfile(profile) })
}
