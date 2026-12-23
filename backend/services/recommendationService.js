import { calculateUtilization, HEALTHY_UTILIZATION, HIGH_UTILIZATION } from '../utils/credit.js'

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

// Builds the recommendations from a profile, using simple visible rules.
// Every item includes the reason it is shown. None of them promise a score change.
// priority is 'high', 'medium', 'positive' or 'habit'.
export function buildRecommendations(profile) {
  const { totalCreditLimit, outstandingBalance, missedPayments, paymentStatus } = profile
  const utilization = calculateUtilization(outstandingBalance, totalCreditLimit)
  const isOverdue = paymentStatus !== 'up-to-date'
  const recommendations = []

  // Rule 1: a payment is overdue now
  if (isOverdue) {
    recommendations.push({
      id: 'clear-overdue',
      title: 'Clear your overdue payment first',
      priority: 'high',
      reason: 'You told us a payment is overdue at the moment.',
      actions: [
        'Pay at least the minimum amount due as soon as you can.',
        'If you cannot pay, call the lender and ask what options they offer.',
      ],
    })
  }

  // Rule 2: one or more missed payments in the last 12 months
  if (missedPayments > 0) {
    recommendations.push({
      id: 'avoid-missed-payments',
      title: 'Avoid missing payment due dates',
      priority: 'high',
      reason: `You have ${missedPayments} missed ${missedPayments === 1 ? 'payment' : 'payments'} in the last 12 months.`,
      actions: [
        'Set up auto-pay for at least the minimum amount due.',
        'Add a reminder a few days before each due date.',
      ],
    })
  }

  // Rule 3: utilization is above the guideline
  if (utilization !== null && utilization > HEALTHY_UTILIZATION) {
    const targetBalance = (totalCreditLimit * HEALTHY_UTILIZATION) / 100
    const amountToPay = Math.ceil(outstandingBalance - targetBalance)

    recommendations.push({
      id: 'reduce-utilization',
      title: 'Reduce high credit utilization',
      priority: utilization > HIGH_UTILIZATION ? 'high' : 'medium',
      reason: `You are using ${utilization}% of your credit limit. A common guideline is ${HEALTHY_UTILIZATION}% or less.`,
      actions: [
        `Paying ${rupees.format(amountToPay)} off your balance would bring you to ${HEALTHY_UTILIZATION}%.`,
        'Pay part of the bill before the statement date, so a lower balance may be reported.',
      ],
    })
  }

  // Rule 4: no missed payments and nothing overdue
  if (missedPayments === 0 && !isOverdue) {
    recommendations.push({
      id: 'consistent-payments',
      title: 'Keep up your consistent payments',
      priority: 'positive',
      reason: 'You have no missed payments in the last 12 months and nothing is overdue.',
      actions: ['Keep auto-pay or reminders on, so this record continues.'],
    })
  }

  // General habits, shown to everyone
  recommendations.push(
    {
      id: 'limit-applications',
      title: 'Avoid unnecessary credit applications',
      priority: 'habit',
      reason: 'Lenders usually check your credit report each time you apply.',
      actions: [
        'Apply only when you need the credit.',
        'Check the eligibility rules before you apply.',
      ],
    },
    {
      id: 'responsible-usage',
      title: 'Maintain responsible credit usage',
      priority: 'habit',
      reason: 'Steady, affordable use builds a longer record of good repayment.',
      actions: [
        'Spend only what you can repay in full each month.',
        'Review your credit report for mistakes at least once a year.',
      ],
    },
  )

  return recommendations
}
