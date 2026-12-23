// Simple credit calculations and the bands CreditWise uses to describe them.
// These are general guide values. Every lender sets its own limits.

export const MIN_SCORE = 300
export const MAX_SCORE = 900

// A common guideline is to use 30% or less of your credit limit
export const HEALTHY_UTILIZATION = 30
export const HIGH_UTILIZATION = 50

export const paymentStatusOptions = [
  { value: 'up-to-date', label: 'All payments up to date', tone: 'good' },
  { value: 'overdue', label: 'Overdue by less than 30 days', tone: 'warning' },
  { value: 'seriously-overdue', label: 'Overdue by 30 days or more', tone: 'bad' },
]

export function getPaymentStatus(value) {
  return paymentStatusOptions.find((option) => option.value === value)
}

export function getScoreCategory(score) {
  if (score === null) return { label: 'No score entered', tone: 'neutral' }
  if (score >= 750) return { label: 'Excellent', tone: 'good' }
  if (score >= 700) return { label: 'Good', tone: 'good' }
  if (score >= 650) return { label: 'Fair', tone: 'warning' }
  return { label: 'Needs work', tone: 'bad' }
}

// Percentage of the credit limit in use, to one decimal place.
// Returns null when there is no credit limit to compare with.
export function getUtilization(balance, limit) {
  if (!limit) return null
  return Math.round((balance / limit) * 1000) / 10
}

export function getUtilizationCategory(utilization) {
  if (utilization === null) return { label: 'Not applicable', tone: 'neutral' }
  if (utilization <= HEALTHY_UTILIZATION) return { label: 'Healthy', tone: 'good' }
  if (utilization <= HIGH_UTILIZATION) return { label: 'Moderate', tone: 'warning' }
  return { label: 'High', tone: 'bad' }
}
