import ScoreChart from '../components/charts/ScoreChart.jsx'
import Card from '../components/common/Card.jsx'
import LoadMessage from '../components/common/LoadMessage.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import ProfilePrompt from '../components/common/ProfilePrompt.jsx'
import PaymentCard from '../components/dashboard/PaymentCard.jsx'
import RecommendationPreview from '../components/dashboard/RecommendationPreview.jsx'
import ScoreCard from '../components/dashboard/ScoreCard.jsx'
import UtilizationCard from '../components/dashboard/UtilizationCard.jsx'
import { useLoadData } from '../hooks/useLoadData.js'
import { getHistory } from '../services/historyService.js'
import { getProfile } from '../services/profileService.js'
import { getRecommendations } from '../services/recommendationService.js'
import '../styles/dashboard.css'

async function loadDashboard() {
  const profile = await getProfile()
  if (profile === null) return { profile }

  const [recommendations, history] = await Promise.all([getRecommendations(), getHistory()])
  return { profile, recommendations, history }
}

function DashboardPage() {
  const { data, error, retry } = useLoadData(loadDashboard)

  return (
    <>
      <PageHeader
        title="Welcome to CreditWise"
        description="See where your credit stands and what to work on next."
      />
      {!data && <LoadMessage error={error} onRetry={retry} />}
      {data?.profile === null && (
        <ProfilePrompt>
          Your dashboard is empty for now. Add your credit limit, balance and payment details to see
          your utilization, advice and progress. A credit score is optional.
        </ProfilePrompt>
      )}
      {data?.profile && (
        <div className="dashboard-grid">
          <ScoreCard profile={data.profile} />
          <UtilizationCard profile={data.profile} />
          <PaymentCard profile={data.profile} />
          <Card title="Score progress" className="dashboard-wide">
            <ScoreChart history={data.history} height={270} />
          </Card>
          <RecommendationPreview recommendations={data.recommendations} />
        </div>
      )}
    </>
  )
}

export default DashboardPage
