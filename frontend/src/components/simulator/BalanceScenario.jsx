import { useState } from 'react'
import { Link } from 'react-router-dom'
import { sampleBalance } from '../../data/sampleBalance.js'
import { formatRupees } from '../../utils/format.js'
import { getBalanceOutcome } from '../../utils/simulatorRules.js'
import Badge from '../common/Badge.jsx'
import UtilizationBar from '../common/UtilizationBar.jsx'
import ScenarioCard from './ScenarioCard.jsx'

// savedProfile is null when the user has not created a profile
function BalanceScenario({ savedProfile }) {
  const [payOffPercent, setPayOffPercent] = useState(0)
  const isSample = savedProfile === null
  const profile = savedProfile ?? sampleBalance

  if (!profile.totalCreditLimit || !profile.outstandingBalance) {
    const outcome = {
      label: 'Nothing to reduce',
      tone: 'neutral',
      text: 'Your profile has no outstanding credit balance.',
    }
    return (
      <ScenarioCard title="Reduce your outstanding balance" outcome={outcome}>
        <p>This scenario needs a credit limit and a balance above 0.</p>
      </ScenarioCard>
    )
  }

  const outcome = getBalanceOutcome(profile, payOffPercent)

  return (
    <ScenarioCard
      title="Reduce your outstanding balance"
      action={isSample && <Badge tone="sample">Sample data</Badge>}
      outcome={outcome}
    >
      <label htmlFor="pay-off" className="slider-label">
        If you paid off <strong>{formatRupees(outcome.payment)}</strong> of{' '}
        {formatRupees(profile.outstandingBalance)}
      </label>
      <input
        id="pay-off"
        type="range"
        min="0"
        max="100"
        step="5"
        value={payOffPercent}
        aria-valuetext={`${payOffPercent}% of your balance`}
        onChange={(event) => setPayOffPercent(Number(event.target.value))}
      />
      <dl className="compare">
        <div>
          <dt>Utilization now</dt>
          <dd>{outcome.before}%</dd>
          <UtilizationBar utilization={outcome.before} />
        </div>
        <div>
          <dt>After payment</dt>
          <dd>{outcome.after}%</dd>
          <UtilizationBar utilization={outcome.after} />
        </div>
      </dl>
      {isSample && (
        <p className="card-note">
          You have no saved profile, so this uses a made-up balance.{' '}
          <Link to="/profile">Create your profile</Link> to use your own.
        </p>
      )}
    </ScenarioCard>
  )
}

export default BalanceScenario
