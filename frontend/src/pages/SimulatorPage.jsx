import LoadMessage from '../components/common/LoadMessage.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import BalanceScenario from '../components/simulator/BalanceScenario.jsx'
import ChoiceScenario from '../components/simulator/ChoiceScenario.jsx'
import { useLoadData } from '../hooks/useLoadData.js'
import { getProfile } from '../services/profileService.js'
import {
  applicationOptions,
  getApplicationOutcome,
  getPaymentOutcome,
  paymentOptions,
} from '../utils/simulatorRules.js'
import '../styles/simulator.css'

async function loadSimulator() {
  return { profile: await getProfile() }
}

function SimulatorPage() {
  const { data, error, retry } = useLoadData(loadSimulator)

  return (
    <div className="narrow-page">
      <PageHeader
        title="Score Simulator"
        description="Try a change and see whether it usually helps or hurts a credit score."
      />
      <p className="notice">
        This is educational guidance, not a prediction of your bureau score. Credit bureaus do not
        publish their exact formulas, so no points are shown.
      </p>
      {!data && <LoadMessage error={error} onRetry={retry} />}
      {data && (
        <div className="scenario-list">
          <BalanceScenario savedProfile={data.profile} />
          <ChoiceScenario
            title="Make timely payments"
            legend="Over the coming months, you would"
            name="payments"
            options={paymentOptions}
            defaultValue="3"
            getOutcome={getPaymentOutcome}
          />
          <ChoiceScenario
            title="Reduce credit applications"
            legend="New applications in the next 6 months"
            name="applications"
            options={applicationOptions}
            defaultValue="2"
            getOutcome={getApplicationOutcome}
          />
        </div>
      )}
    </div>
  )
}

export default SimulatorPage
