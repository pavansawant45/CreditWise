import { isDBConnected } from '../config/db.js'

// GET /api/health
// Returns 200 whenever the API is running. The database status is reported
// separately, because the API can be up while MongoDB is down.
export function getHealth(req, res) {
  res.json({
    status: 'ok',
    message: 'CreditWise API is running',
    database: isDBConnected() ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  })
}
