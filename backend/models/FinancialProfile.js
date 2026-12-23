import mongoose from 'mongoose'

// Accept real numbers and text only. Without this, Mongoose would quietly turn
// values such as true into 1.
mongoose.Schema.Types.Number.cast(false)
mongoose.Schema.Types.String.cast(false)

export const PAYMENT_STATUSES = ['up-to-date', 'overdue', 'seriously-overdue']

const MAX_AMOUNT = 1000000000 // 100 crore

const wholeNumber = {
  validator: Number.isInteger,
  message: 'Enter a whole number.',
}

const financialProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Typed in by the user from their own report. Never calculated by this app.
    creditScore: {
      type: Number,
      default: null,
      cast: 'The credit score must be a number.',
      min: [300, 'The score must be between 300 and 900.'],
      max: [900, 'The score must be between 300 and 900.'],
      validate: {
        validator: (score) => score === null || Number.isInteger(score),
        message: 'Enter a whole number.',
      },
    },
    totalCreditLimit: {
      type: Number,
      required: [true, 'Enter your total credit limit.'],
      cast: 'The total credit limit must be a number.',
      min: [0, 'This cannot be negative.'],
      max: [MAX_AMOUNT, 'This must be 100,00,00,000 or less.'],
    },
    outstandingBalance: {
      type: Number,
      required: [true, 'Enter your outstanding balance.'],
      cast: 'The outstanding balance must be a number.',
      min: [0, 'This cannot be negative.'],
      max: [MAX_AMOUNT, 'This must be 100,00,00,000 or less.'],
    },
    activeCreditAccounts: {
      type: Number,
      required: [true, 'Enter your number of active accounts.'],
      cast: 'The number of active accounts must be a number.',
      min: [0, 'This cannot be negative.'],
      max: [100, 'This must be 100 or less.'],
      validate: wholeNumber,
    },
    // Missed payments in the last 12 months
    missedPayments: {
      type: Number,
      required: [true, 'Enter your number of missed payments.'],
      cast: 'The number of missed payments must be a number.',
      min: [0, 'This cannot be negative.'],
      max: [100, 'This must be 100 or less.'],
      validate: wholeNumber,
    },
    paymentStatus: {
      type: String,
      required: [true, 'Choose your current payment status.'],
      cast: 'Choose one of the listed payment statuses.',
      enum: {
        values: PAYMENT_STATUSES,
        message: 'Choose one of the listed payment statuses.',
      },
    },
  },
  // timestamps adds createdAt and updatedAt automatically
  { timestamps: true, versionKey: false },
)

financialProfileSchema.index(
  { userId: 1 },
  {
    unique: true,
    partialFilterExpression: { userId: { $type: 'objectId' } },
  },
)

// Checks that compare two fields with each other
financialProfileSchema.pre('validate', function () {
  if (this.totalCreditLimit >= 0 && this.outstandingBalance > this.totalCreditLimit) {
    this.invalidate(
      'outstandingBalance',
      'The balance cannot be more than your total credit limit.',
    )
  }
  if (this.totalCreditLimit > 0 && this.activeCreditAccounts === 0) {
    this.invalidate(
      'activeCreditAccounts',
      'You have a credit limit, so enter at least 1 account.',
    )
  }
  if (['overdue', 'seriously-overdue'].includes(this.paymentStatus) && this.missedPayments === 0) {
    this.invalidate('missedPayments', 'You have an overdue payment, so enter at least 1.')
  }
})

export default mongoose.model('FinancialProfile', financialProfileSchema)
