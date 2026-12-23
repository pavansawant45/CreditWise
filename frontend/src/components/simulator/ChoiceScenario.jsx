import { useState } from 'react'
import ChoiceGroup from '../common/ChoiceGroup.jsx'
import ScenarioCard from './ScenarioCard.jsx'

// A scenario with a fixed set of answers. getOutcome turns a choice into a result.
function ChoiceScenario({ title, legend, name, options, defaultValue, getOutcome }) {
  const [choice, setChoice] = useState(defaultValue)

  return (
    <ScenarioCard title={title} outcome={getOutcome(choice)}>
      <ChoiceGroup
        legend={legend}
        name={name}
        options={options}
        value={choice}
        onChange={setChoice}
      />
    </ScenarioCard>
  )
}

export default ChoiceScenario
