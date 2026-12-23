import { Link } from 'react-router-dom'
import { getScoreCategory } from '../../utils/credit.js'
import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'
import ScoreGauge from '../charts/ScoreGauge.jsx'

function ScoreCard({ profile }) {
  const { creditScore } = profile
  const category = getScoreCategory(creditScore)

  return (
    <Card title="Credit score">
      <ScoreGauge score={creditScore} />
      <div className="score-category">
        <span>Credit health</span>
        <Badge tone={category.tone}>{category.label}</Badge>
      </div>
      <p className="card-note">
        {creditScore === null ? (
          <>
            Have a score from your bureau report? <Link to="/profile">Add it to your profile</Link>
          </>
        ) : (
          'You entered this score, and CreditWise has not checked it. The category looks at the score only and uses general guide ranges, not a bureau rating.'
        )}
      </p>
    </Card>
  )
}

export default ScoreCard
