import { getErrorMessage } from '../../services/api.js'

// Shown while a page is loading its data, or when loading fails
function LoadMessage({ error, onRetry }) {
  if (error) {
    return (
      <div className="card load-error" role="alert">
        <h2>Your data could not be loaded</h2>
        <p>{getErrorMessage(error)}</p>
        <button type="button" className="button" onClick={onRetry}>
          Try again
        </button>
      </div>
    )
  }
  return (
    <p className="load-message" role="status">
      Loading…
    </p>
  )
}

export default LoadMessage
