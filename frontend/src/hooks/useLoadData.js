import { useEffect, useState } from 'react'

// Loads data when a page opens. Pass a function defined outside the component,
// so it stays the same between renders and the data loads only once.
export function useLoadData(loadFunction) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    let isCurrent = true // false after the user leaves the page

    loadFunction()
      .then((result) => isCurrent && setData(result))
      .catch((err) => isCurrent && setError(err))

    return () => {
      isCurrent = false
    }
  }, [loadFunction, attempt])

  // Clears the error and loads again
  function retry() {
    setError(null)
    setAttempt(attempt + 1)
  }

  return { data, error, retry }
}
