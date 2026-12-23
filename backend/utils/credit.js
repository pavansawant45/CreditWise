// General guide values. Every lender sets its own limits.
export const HEALTHY_UTILIZATION = 30
export const HIGH_UTILIZATION = 50

// Percentage of the credit limit in use, to one decimal place.
// Returns null when the limit is 0, because we cannot divide by zero.
export function calculateUtilization(outstandingBalance, totalCreditLimit) {
  if (!totalCreditLimit) return null

  const utilization = (outstandingBalance / totalCreditLimit) * 100
  return Math.round(utilization * 10) / 10
}
