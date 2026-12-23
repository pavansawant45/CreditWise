import FinancialProfile from '../models/FinancialProfile.js'
import { buildRecommendations } from '../services/recommendationService.js'

// GET /api/recommendations
export async function getRecommendations(req, res) {
  const profile = await FinancialProfile.findOne({ userId: req.user.id })

  if (!profile) {
    return res.status(404).json({ message: 'Save your financial profile first.' })
  }
  res.json({ recommendations: buildRecommendations(profile) })
}
