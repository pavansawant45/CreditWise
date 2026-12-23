import PriorityBadge from './PriorityBadge.jsx'

function RecommendationCard({ recommendation }) {
  const { title, priority, reason, actions } = recommendation

  return (
    <li className="card">
      <div className="card-header">
        <h3>{title}</h3>
        <PriorityBadge priority={priority} />
      </div>
      <p className="recommendation-reason">{reason}</p>
      <ul className="action-list">
        {actions.map((action) => (
          <li key={action}>{action}</li>
        ))}
      </ul>
    </li>
  )
}

export default RecommendationCard
