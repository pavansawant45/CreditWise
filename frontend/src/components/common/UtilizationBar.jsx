import { getUtilizationCategory, HEALTHY_UTILIZATION } from '../../utils/credit.js'

// Horizontal bar with a marker at the 30% guideline
function UtilizationBar({ utilization }) {
  const { tone } = getUtilizationCategory(utilization)
  const width = Math.min(utilization ?? 0, 100)

  return (
    <div className="utilization-bar" aria-hidden="true">
      <div className={`utilization-fill fill-${tone}`} style={{ width: `${width}%` }} />
      <div className="utilization-marker" style={{ left: `${HEALTHY_UTILIZATION}%` }} />
    </div>
  )
}

export default UtilizationBar
