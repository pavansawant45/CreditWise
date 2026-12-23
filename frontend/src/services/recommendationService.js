import api from './api.js'

// The backend builds the recommendations from the saved profile
export async function getRecommendations() {
  const response = await api.get('/recommendations')
  return response.data.recommendations
}
