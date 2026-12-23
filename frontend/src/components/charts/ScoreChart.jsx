import { Link } from 'react-router-dom'
import { MAX_SCORE, MIN_SCORE } from '../../utils/credit.js'
import HistoryChart from './HistoryChart.jsx'

// Picks axis values that zoom in on the scores we have
function getTicks(scores) {
  const lowest = Math.min(...scores)
  const highest = Math.max(...scores)

  let gap = 25
  if (highest - lowest > 100) gap = 50
  if (highest - lowest > 250) gap = 100

  let start = Math.floor(lowest / gap) * gap
  let end = Math.ceil(highest / gap) * gap

  // With one score such as 725, start and end are equal, so make some room
  if (start === end) {
    start = Math.max(start - gap, MIN_SCORE)
    end = Math.min(end + gap, MAX_SCORE)
  }

  const ticks = []
  for (let tick = start; tick <= end; tick += gap) {
    ticks.push(tick)
  }
  return ticks
}

function ScoreChart({ history, isSample, height }) {
  // The score is optional, so some entries may not have one
  const scores = history.map((entry) => entry.creditScore).filter((score) => score !== null)

  if (scores.length === 0) {
    return (
      <p className="chart-empty">
        There are no credit scores to show yet. <Link to="/profile">Add a score to your profile</Link>
      </p>
    )
  }

  const ticks = getTicks(scores)

  return (
    <HistoryChart
      history={history}
      isSample={isSample}
      height={height}
      dataKey="creditScore"
      name="score"
      color="var(--blue)"
      domain={[ticks[0], ticks.at(-1)]}
      ticks={ticks}
    />
  )
}

export default ScoreChart
