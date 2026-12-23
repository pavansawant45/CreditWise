import api from './api.js'

// Returns the saved profile, or null when nothing has been saved yet.
// If the request fails, the error goes to the page, so a problem is never
// mistaken for "no profile".
export async function getProfile() {
  const response = await api.get('/profile')
  return response.data.profile
}

export async function saveProfile(values) {
  const response = await api.put('/profile', values)
  return response.data.profile
}
