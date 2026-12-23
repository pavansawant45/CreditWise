import axios from 'axios'

// One shared Axios instance, so the base URL is set in a single place
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
})

// Our API always answers with JSON. Anything else (such as an HTML page from a
// wrong address) is treated as an error, so it is never mistaken for "no data".
api.interceptors.response.use((response) => {
  if (typeof response.data !== 'object') {
    throw new Error('The response did not come from the CreditWise API')
  }
  return response
})

// Turns an Axios error into a message we can show to the user.
// Our API always sends errors as { message }. If there is no message,
// the request never reached the API.
export function getErrorMessage(error) {
  return (
    error.response?.data?.message ||
    'CreditWise could not be reached. Check your internet connection, then try again in a few minutes.'
  )
}

// Messages for single form fields, sent when the API rejects a profile
export function getFieldErrors(error) {
  return error.response?.data?.errors ?? {}
}

export default api
