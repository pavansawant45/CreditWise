import { MAX_SCORE, MIN_SCORE } from './credit.js'

const MAX_AMOUNT = 1000000000 // 100 crore

// Form inputs give us text. Allow commas, so "3,00,000" works.
function cleanNumber(text) {
  return text.trim().replaceAll(',', '')
}

function checkNumber(text, { name, max, wholeNumber }) {
  const value = cleanNumber(text)

  if (value === '') return `Enter ${name}.`
  if (value.startsWith('-')) return 'This cannot be negative.'
  if (wholeNumber && !/^\d+$/.test(value)) return 'Enter a whole number, using digits only.'
  if (!/^\d+(\.\d{1,2})?$/.test(value)) return 'Enter an amount using digits only, e.g. 50000.'
  if (Number(value) > max) return `This must be ${max.toLocaleString('en-IN')} or less.`
  return ''
}

// Takes the form values (text) and returns an object of error messages.
// The backend checks the same rules again before saving.
// An empty object means the form is valid.
export function validateProfile(values) {
  const errors = {}

  // The score is optional, so only check it when something was typed
  const score = cleanNumber(values.creditScore)
  if (score !== '' && !/^\d+$/.test(score)) {
    errors.creditScore = 'Enter the score as a whole number, or leave it empty.'
  } else if (score !== '' && (Number(score) < MIN_SCORE || Number(score) > MAX_SCORE)) {
    errors.creditScore = `The score must be between ${MIN_SCORE} and ${MAX_SCORE}.`
  }

  errors.totalCreditLimit = checkNumber(values.totalCreditLimit, {
    name: 'your total credit limit',
    max: MAX_AMOUNT,
  })
  errors.outstandingBalance = checkNumber(values.outstandingBalance, {
    name: 'your outstanding balance',
    max: MAX_AMOUNT,
  })
  errors.activeCreditAccounts = checkNumber(values.activeCreditAccounts, {
    name: 'your number of active accounts',
    max: 100,
    wholeNumber: true,
  })
  errors.missedPayments = checkNumber(values.missedPayments, {
    name: 'your number of missed payments',
    max: 100,
    wholeNumber: true,
  })

  if (!values.paymentStatus) {
    errors.paymentStatus = 'Choose your current payment status.'
  }

  // Checks that compare two fields. Only run them when both fields are valid.
  const { totalCreditLimit, outstandingBalance, activeCreditAccounts, missedPayments } =
    toProfile(values)

  if (!errors.totalCreditLimit && !errors.outstandingBalance) {
    if (outstandingBalance > totalCreditLimit) {
      errors.outstandingBalance = 'The balance cannot be more than your total credit limit.'
    }
  }
  if (!errors.totalCreditLimit && !errors.activeCreditAccounts) {
    if (totalCreditLimit > 0 && activeCreditAccounts === 0) {
      errors.activeCreditAccounts = 'You have a credit limit, so enter at least 1 account.'
    }
  }
  if (!errors.paymentStatus && !errors.missedPayments) {
    if (values.paymentStatus !== 'up-to-date' && missedPayments === 0) {
      errors.missedPayments = 'You have an overdue payment, so enter at least 1.'
    }
  }

  // Keep only the fields that have a message
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message))
}

// Converts the form text into the numbers we save
export function toProfile(values) {
  const score = cleanNumber(values.creditScore)

  return {
    creditScore: score === '' ? null : Number(score),
    totalCreditLimit: Number(cleanNumber(values.totalCreditLimit)),
    outstandingBalance: Number(cleanNumber(values.outstandingBalance)),
    activeCreditAccounts: Number(cleanNumber(values.activeCreditAccounts)),
    missedPayments: Number(cleanNumber(values.missedPayments)),
    paymentStatus: values.paymentStatus,
  }
}
