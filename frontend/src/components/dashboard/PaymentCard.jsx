import { getPaymentStatus } from '../../utils/credit.js'
import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'

function PaymentCard({ profile }) {
  const { missedPayments, paymentStatus } = profile
  const status = getPaymentStatus(paymentStatus)

  return (
    <Card title="Payment history">
      <p className="big-number">
        {missedPayments}
        <span>missed in the last 12 months</span>
      </p>
      <Badge tone={status.tone}>{status.label}</Badge>
      <p className="card-note">Based on the details you entered in your financial profile.</p>
    </Card>
  )
}

export default PaymentCard
