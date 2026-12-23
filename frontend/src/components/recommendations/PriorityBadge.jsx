import Badge from '../common/Badge.jsx'

const priorities = {
  high: { label: 'High priority', tone: 'bad' },
  medium: { label: 'Medium priority', tone: 'warning' },
  positive: { label: 'Going well', tone: 'good' },
  habit: { label: 'Good habit', tone: 'neutral' },
}

function PriorityBadge({ priority }) {
  const { label, tone } = priorities[priority]
  return <Badge tone={tone}>{label}</Badge>
}

export default PriorityBadge
