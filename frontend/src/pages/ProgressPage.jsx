import { useState } from 'react'
import { Link } from 'react-router-dom'
import HistoryChart from '../components/charts/HistoryChart.jsx'
import ScoreChart from '../components/charts/ScoreChart.jsx'
import Badge from '../components/common/Badge.jsx'
import Card from '../components/common/Card.jsx'
import ChoiceGroup from '../components/common/ChoiceGroup.jsx'
import LoadMessage from '../components/common/LoadMessage.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import ProfilePrompt from '../components/common/ProfilePrompt.jsx'
import HistoryTable from '../components/progress/HistoryTable.jsx'
import { sampleHistory } from '../data/sampleHistory.js'
import { useLoadData } from '../hooks/useLoadData.js'
import { getHistory } from '../services/historyService.js'
import { getProfile } from '../services/profileService.js'
import { HEALTHY_UTILIZATION } from '../utils/credit.js'
import '../styles/progress.css'

// The value is how many entries to show, counting back from the latest
const sampleRanges = [
  { value: '6', label: '6 months' },
  { value: '12', label: '12 months' },
]
const savedRanges = [
  { value: '6', label: '6 updates' },
  { value: '12', label: '12 updates' },
  { value: 'all', label: 'All updates' },
]

async function loadProgress() {
  const profile = await getProfile()
  if (profile === null) return { history: sampleHistory, isSample: true }

  return { history: await getHistory(), isSample: false }
}

function ProgressPage() {
  const { data, error, retry } = useLoadData(loadProgress)

  return (
    <>
      <PageHeader
        title="Progress Tracker"
        description="How your credit score and utilization change over time."
      />
      {!data && <LoadMessage error={error} onRetry={retry} />}
      {data?.isSample && (
        <ProfilePrompt>
          Your history starts when you save your profile. The charts below are sample data, made up to
          show what this page looks like.
        </ProfilePrompt>
      )}
      {data?.history.length === 0 && (
        <p className="card">
          Your profile is saved, but there is no history yet.{' '}
          <Link to="/profile">Save your profile again</Link> to add the first entry.
        </p>
      )}
      {data?.history.length > 0 && <ProgressDetails history={data.history} isSample={data.isSample} />}
    </>
  )
}

function ProgressDetails({ history, isSample }) {
  const [range, setRange] = useState('12')

  const visibleHistory = range === 'all' ? history : history.slice(-Number(range))
  const hasUtilization = visibleHistory.some((entry) => entry.creditUtilization !== null)
  const sampleBadge = isSample && <Badge tone="sample">Sample data</Badge>

  return (
    <>
      <ChoiceGroup
        legend="Show the last"
        name="range"
        options={isSample ? sampleRanges : savedRanges}
        value={range}
        onChange={setRange}
      />
      {!isSample && (
        <p className="card-note">
          Each entry is a change you saved. Scores are the ones you entered, not bureau data.
        </p>
      )}
      <div className="progress-list">
        <Card title="Credit score" action={sampleBadge}>
          <ScoreChart history={visibleHistory} isSample={isSample} height={300} />
        </Card>
        <Card title="Credit utilization" action={sampleBadge}>
          {hasUtilization ? (
            <HistoryChart
              history={visibleHistory}
              isSample={isSample}
              height={240}
              dataKey="creditUtilization"
              name="utilization"
              unit="%"
              color="var(--purple)"
              domain={[0, 100]}
              ticks={[0, 20, 40, 60, 80, 100]}
              guideline={HEALTHY_UTILIZATION}
            />
          ) : (
            <p className="chart-empty">Utilization needs a credit limit. These entries have a limit of 0.</p>
          )}
        </Card>
        <Card title={isSample ? 'Month by month' : 'Saved changes'} action={sampleBadge}>
          <HistoryTable history={visibleHistory} isSample={isSample} />
        </Card>
      </div>
    </>
  )
}

export default ProgressPage
