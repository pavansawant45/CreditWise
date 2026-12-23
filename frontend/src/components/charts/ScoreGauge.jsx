import { MAX_SCORE, MIN_SCORE } from '../../utils/credit.js'

const ARC = 'M 14 100 A 86 86 0 0 1 186 100'

function ScoreGauge({ score }) {
  const percent = score === null ? 0 : ((score - MIN_SCORE) / (MAX_SCORE - MIN_SCORE)) * 100

  return (
    <div className="gauge">
      {/* pathLength="100" lets us draw the arc using percentages */}
      <svg viewBox="0 0 200 108" aria-hidden="true">
        <path d={ARC} className="gauge-track" />
        {percent > 0 && (
          <path
            d={ARC}
            className="gauge-fill"
            pathLength="100"
            strokeDasharray={`${percent} 100`}
          />
        )}
      </svg>
      <p className="gauge-score">{score ?? '–'}</p>
      <div className="gauge-range">
        <span>{MIN_SCORE}</span>
        <span>{MAX_SCORE}</span>
      </div>
    </div>
  )
}

export default ScoreGauge
