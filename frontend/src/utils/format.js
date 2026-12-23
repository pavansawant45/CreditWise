// 87500 -> '₹87,500' and 87500.5 -> '₹87,500.50'
export function formatRupees(amount) {
  const roundedAmount = Math.round(amount * 100) / 100

  return roundedAmount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: Number.isInteger(roundedAmount) ? 0 : 2,
    maximumFractionDigits: 2,
  })
}

function formatDate(date, options) {
  return new Date(date).toLocaleString('en-IN', options)
}

// 'Mar 2026'
export function formatMonth(date) {
  return formatDate(date, { month: 'short', year: 'numeric' })
}

// 'Mar'
export function formatShortMonth(date) {
  return formatMonth(date).slice(0, 3)
}

// '23 Dec 2026'
export function formatDay(date) {
  return formatDate(date, { day: 'numeric', month: 'short', year: 'numeric' })
}

// '23 Dec'
export function formatShortDay(date) {
  return formatDate(date, { day: 'numeric', month: 'short' })
}

// '1:05 pm'
export function formatTime(date) {
  return formatDate(date, { hour: 'numeric', minute: '2-digit' })
}
