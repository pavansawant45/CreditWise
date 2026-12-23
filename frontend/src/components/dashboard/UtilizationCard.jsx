import { getUtilizationCategory, HEALTHY_UTILIZATION } from '../../utils/credit.js'
import { formatRupees } from '../../utils/format.js'
import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'
import UtilizationBar from '../common/UtilizationBar.jsx'

function UtilizationCard({ profile }) {
  const { totalCreditLimit, outstandingBalance, creditUtilization: utilization } = profile
  const category = getUtilizationCategory(utilization)
  const unusedCredit = totalCreditLimit - outstandingBalance

  return (
    <Card
      title="Credit utilization"
      action={<Badge tone={category.tone}>{category.label}</Badge>}
    >
      <p className="big-number">{utilization === null ? '–' : `${utilization}%`}</p>
      <UtilizationBar utilization={utilization} />
      <p className="card-note">
        {utilization === null
          ? 'Utilization needs a credit limit. You entered a limit of 0.'
          : `The marker shows the common guideline of ${HEALTHY_UTILIZATION}% or less.`}
      </p>
      <dl className="money-list">
        <div>
          <dt>Outstanding balance</dt>
          <dd>{formatRupees(outstandingBalance)}</dd>
        </div>
        <div>
          <dt>Total credit limit</dt>
          <dd>{formatRupees(totalCreditLimit)}</dd>
        </div>
        <div>
          <dt>Unused credit</dt>
          <dd>{formatRupees(unusedCredit)}</dd>
        </div>
      </dl>
    </Card>
  )
}

export default UtilizationCard
