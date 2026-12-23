import api from './api.js'

export async function getHistory() {
  const response = await api.get('/history')
  return response.data.history
}

// Adds the saved profile to the history. The backend skips it if nothing changed.
export async function saveSnapshot() {
  await api.post('/history')
}
