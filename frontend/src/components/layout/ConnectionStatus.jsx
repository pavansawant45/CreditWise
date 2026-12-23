import { useEffect, useState } from 'react'
import { getErrorMessage } from '../../services/api.js'
import { getHealth } from '../../services/healthService.js'

// Small line in the footer that shows whether the backend and database are working
function ConnectionStatus() {
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  function checkHealth() {
    getHealth()
      .then((health) =>
        setMessage(
          health.database === 'connected'
            ? 'CreditWise is connected.'
            : 'Your saved details are not available right now.',
        ),
      )
      .catch((error) => setMessage(getErrorMessage(error)))
      .finally(() => setIsLoading(false))
  }

  // Check once when the app opens
  useEffect(() => {
    checkHealth()
  }, [])

  function handleCheckAgain() {
    setIsLoading(true)
    checkHealth()
  }

  return (
    <div className="connection">
      <span role="status">{isLoading ? 'Checking the connection…' : message}</span>
      <button type="button" className="text-button" onClick={handleCheckAgain} disabled={isLoading}>
        Check again
      </button>
    </div>
  )
}

export default ConnectionStatus
