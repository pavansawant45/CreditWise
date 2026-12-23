import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'

// One "what if" question. The control goes in children, the answer in outcome.
function ScenarioCard({ title, action, outcome, children }) {
  return (
    <Card title={title} action={action} className="scenario">
      <div className="scenario-body">
        <div>{children}</div>
        <div className="scenario-outcome" role="status">
          <Badge tone={outcome.tone}>{outcome.label}</Badge>
          <p>{outcome.text}</p>
        </div>
      </div>
    </Card>
  )
}

export default ScenarioCard
