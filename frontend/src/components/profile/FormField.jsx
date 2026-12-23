// A label, a hint, an input or select, and an error message.
// Pass <option> elements as children to get a select instead of a text input.
function FormField({ label, name, hint, error, prefix, children, ...inputProps }) {
  const hintId = `${name}-hint`
  const errorId = `${name}-error`

  const sharedProps = {
    id: name,
    name,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${hintId} ${errorId}` : hintId,
    ...inputProps,
  }

  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <p id={hintId} className="field-hint">
        {hint}
      </p>
      <div className="field-control">
        {prefix && <span aria-hidden="true">{prefix}</span>}
        {children ? (
          <select {...sharedProps}>{children}</select>
        ) : (
          <input type="text" autoComplete="off" {...sharedProps} />
        )}
      </div>
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
