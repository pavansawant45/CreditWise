import { Link } from 'react-router-dom'
import Card from '../common/Card.jsx'
import PriorityBadge from '../recommendations/PriorityBadge.jsx'

function RecommendationPreview({ recommendations }) {
  return (
    <Card title="What to work on" action={<Link to="/recommendations">See all</Link>}>
      <ul className="preview-list">
        {recommendations.slice(0, 3).map(({ id, title, priority, reason }) => (
          <li key={id}>
            <div>
              <h3>{title}</h3>
              <p>{reason}</p>
            </div>
            <PriorityBadge priority={priority} />
          </li>
        ))}
      </ul>
    </Card>
  )
}

export default RecommendationPreview
