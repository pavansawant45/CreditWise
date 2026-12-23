import { getUtilization, getUtilizationCategory, HEALTHY_UTILIZATION } from './credit.js'

// Each function describes the likely direction of a change, never a number of
// points. Bureaus do not publish their formulas, so points would be a guess.

export function getBalanceOutcome(profile, payOffPercent) {
  const { outstandingBalance, totalCreditLimit } = profile
  const payment = (outstandingBalance * payOffPercent) / 100
  const before = getUtilization(outstandingBalance, totalCreditLimit)
  const after = getUtilization(outstandingBalance - payment, totalCreditLimit)
  const result = { payment, before, after }

  if (payOffPercent === 0) {
    return {
      ...result,
      label: 'No change',
      tone: 'neutral',
      text: 'Move the slider to see how a payment changes your utilization.',
    }
  }
  if (before <= HEALTHY_UTILIZATION) {
    return {
      ...result,
      label: 'Already healthy',
      tone: 'good',
      text: `You are already at ${HEALTHY_UTILIZATION}% or below. Paying more still reduces the interest you may owe.`,
    }
  }
  return {
    ...result,
    label: 'Usually helps',
    tone: 'good',
    text:
      after <= HEALTHY_UTILIZATION
        ? `This brings you within the ${HEALTHY_UTILIZATION}% guideline. Lower utilization is generally seen as a good sign.`
        : `Your utilization falls but stays ${getUtilizationCategory(after).label.toLowerCase()}. The guideline is ${HEALTHY_UTILIZATION}% or less.`,
  }
}

export const paymentOptions = [
  { value: 'miss', label: 'Miss one payment' },
  { value: '3', label: '3 months on time' },
  { value: '6', label: '6 months on time' },
  { value: '12', label: '12 months on time' },
]

export function getPaymentOutcome(choice) {
  if (choice === 'miss') {
    return {
      label: 'Usually hurts',
      tone: 'bad',
      text: 'Lenders report late payments, and the record can stay on your report for years.',
    }
  }
  if (choice === '3') {
    return {
      label: 'A good start',
      tone: 'good',
      text: 'Three months on time is a start. Payment history builds slowly, so keep going.',
    }
  }
  return {
    label: 'Usually helps',
    tone: 'good',
    text: `${choice} months on time shows a steady pattern. Older missed payments tend to matter less over time.`,
  }
}

export const applicationOptions = [
  { value: '0', label: 'None' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3 or more' },
]

export function getApplicationOutcome(choice) {
  if (choice === '0') {
    return {
      label: 'No negative effect',
      tone: 'good',
      text: 'With no applications, no new lender checks are added to your credit report.',
    }
  }
  if (choice === '1') {
    return {
      label: 'Small effect',
      tone: 'neutral',
      text: 'One application you need is normal. The check may have a small, temporary effect.',
    }
  }
  return {
    label: 'Usually hurts',
    tone: 'bad',
    text: 'Several applications close together can look like you urgently need credit.',
  }
}
