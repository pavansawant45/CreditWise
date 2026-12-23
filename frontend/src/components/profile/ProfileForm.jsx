import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getErrorMessage, getFieldErrors } from '../../services/api.js'
import { saveSnapshot } from '../../services/historyService.js'
import { saveProfile } from '../../services/profileService.js'
import { paymentStatusOptions } from '../../utils/credit.js'
import { toProfile, validateProfile } from '../../utils/validateProfile.js'
import FormField from './FormField.jsx'

const emptyValues = {
  creditScore: '',
  totalCreditLimit: '',
  outstandingBalance: '',
  activeCreditAccounts: '',
  missedPayments: '',
  paymentStatus: '',
}

// Inputs work with text, so convert the saved numbers to text
function toFormValues(profile) {
  return {
    creditScore: profile.creditScore === null ? '' : String(profile.creditScore),
    totalCreditLimit: String(profile.totalCreditLimit),
    outstandingBalance: String(profile.outstandingBalance),
    activeCreditAccounts: String(profile.activeCreditAccounts),
    missedPayments: String(profile.missedPayments),
    paymentStatus: profile.paymentStatus,
  }
}

// profile is null when nothing has been saved yet
function ProfileForm({ profile, onSaved }) {
  const [values, setValues] = useState(profile === null ? emptyValues : toFormValues(profile))
  const [errors, setErrors] = useState({})
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [saveError, setSaveError] = useState('')

  function handleChange(event) {
    const newValues = { ...values, [event.target.name]: event.target.value }
    setValues(newValues)
    setIsSaved(false)
    setSaveError('')

    // After the first submit, update the messages as the user fixes them
    if (hasSubmitted) {
      setErrors(validateProfile(newValues))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const newErrors = validateProfile(values)

    setHasSubmitted(true)
    setErrors(newErrors)
    setIsSaved(false)
    setSaveError('')

    // Move to the first field that needs fixing
    const firstInvalidField = Object.keys(values).find((name) => newErrors[name])
    if (firstInvalidField) {
      form.elements[firstInvalidField].focus()
      return
    }

    setIsSaving(true)
    try {
      await saveProfile(toProfile(values))
      setIsSaved(true)
      onSaved()
    } catch (error) {
      setErrors(getFieldErrors(error))
      setSaveError(`Your changes were not saved. ${getErrorMessage(error)}`)
      setIsSaving(false)
      return
    }

    // The profile is safe now. The history entry is a separate step that can fail.
    try {
      await saveSnapshot()
    } catch {
      setSaveError('This change is missing from your progress history. Save again to add it.')
    }
    setIsSaving(false)
  }

  // The props every field needs
  function getFieldProps(name) {
    return { name, value: values[name], error: errors[name], onChange: handleChange }
  }

  const errorCount = Object.keys(errors).length

  return (
    <form className="card profile-form" onSubmit={handleSubmit} noValidate>
      <div className="field-grid">
        <FormField
          {...getFieldProps('creditScore')}
          label="Current credit score (optional)"
          hint="From your own bureau report, between 300 and 900."
          inputMode="numeric"
        />
        <FormField
          {...getFieldProps('totalCreditLimit')}
          label="Total credit limit"
          hint="Add up the limits on all your credit cards."
          prefix="₹"
          inputMode="decimal"
        />
        <FormField
          {...getFieldProps('outstandingBalance')}
          label="Outstanding credit balance"
          hint="The total you owe on those cards today."
          prefix="₹"
          inputMode="decimal"
        />
        <FormField
          {...getFieldProps('activeCreditAccounts')}
          label="Active credit accounts"
          hint="Credit cards and loans that are open now."
          inputMode="numeric"
        />
        <FormField
          {...getFieldProps('missedPayments')}
          label="Missed payments"
          hint="Count the last 12 months. Enter 0 if none."
          inputMode="numeric"
        />
        <FormField
          {...getFieldProps('paymentStatus')}
          label="Payment status"
          hint="Where your payments stand today."
        >
          <option value="">Choose a status</option>
          {paymentStatusOptions.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </FormField>
      </div>

      <div className="form-actions">
        <button type="submit" className="button" disabled={isSaving}>
          {isSaving ? 'Saving…' : 'Save profile'}
        </button>
      </div>

      <div className="form-result" role="status">
        {errorCount > 0 && !saveError && (
          <p className="form-failed">
            {errorCount === 1 ? '1 field needs' : `${errorCount} fields need`} fixing before you
            can save.
          </p>
        )}
        {isSaved && (
          <p className="form-saved">
            Profile saved. <Link to="/">View your dashboard</Link>
          </p>
        )}
        {saveError && <p className="form-failed">{saveError}</p>}
      </div>
    </form>
  )
}

export default ProfileForm
