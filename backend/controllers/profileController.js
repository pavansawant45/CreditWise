import FinancialProfile from '../models/FinancialProfile.js'
import { calculateUtilization } from '../utils/credit.js'
import { runInOrder } from '../utils/runInOrder.js'

// Prepares a saved profile for the response and adds the calculated utilization
function formatProfile(profile) {
  const fields = profile.toObject()
  delete fields._id
  delete fields.userId

  return {
    ...fields,
    creditUtilization: calculateUtilization(fields.outstandingBalance, fields.totalCreditLimit),
  }
}

// GET /api/profile
// Returns { profile: null } when nothing has been saved yet
export async function getProfile(req, res) {
  const profile = await FinancialProfile.findOne({ userId: req.user.id })
  res.json({ profile: profile ? formatProfile(profile) : null })
}

function setProfileFields(profile, body) {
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
}

async function createOrUpdateProfile(userId, body) {
  const existingProfile = await FinancialProfile.findOne({ userId })
  const profile = existingProfile ?? new FinancialProfile({ userId })
  setProfileFields(profile, body)

  try {
    await profile.save()
    return { profile, isNew: !existingProfile }
  } catch (error) {
    if (error?.code !== 11000 || existingProfile) {
      throw error
    }

    // Another request for this user created the profile after our initial read.
    const concurrentlyCreatedProfile = await FinancialProfile.findOne({ userId })
    if (!concurrentlyCreatedProfile) {
      throw error
    }

    setProfileFields(concurrentlyCreatedProfile, body)
    await concurrentlyCreatedProfile.save()
    return { profile: concurrentlyCreatedProfile, isNew: false }
  }
}

// PUT /api/profile
// Creates the profile, or replaces the values of the existing one
export async function saveProfile(req, res) {
  const { profile, isNew } = await runInOrder(() =>
    createOrUpdateProfile(req.user.id, req.body ?? {}),
  )

  res.status(isNew ? 201 : 200).json({ profile: formatProfile(profile) })
}
