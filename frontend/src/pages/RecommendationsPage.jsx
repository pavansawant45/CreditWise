import LoadMessage from '../components/common/LoadMessage.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import ProfilePrompt from '../components/common/ProfilePrompt.jsx'
import RecommendationCard from '../components/recommendations/RecommendationCard.jsx'
import { useLoadData } from '../hooks/useLoadData.js'
import { getProfile } from '../services/profileService.js'
import { getRecommendations } from '../services/recommendationService.js'
import '../styles/recommendations.css'

async function loadPage() {
  const profile = await getProfile()
  const recommendations = profile === null ? [] : await getRecommendations()
  return { profile, recommendations }
}

function RecommendationsPage() {
  const { data, error, retry } = useLoadData(loadPage)
  const personal = data?.recommendations.filter((item) => item.priority !== 'habit')
  const habits = data?.recommendations.filter((item) => item.priority === 'habit')

  return (
    <div className="narrow-page">
      <PageHeader
        title="Recommendations"
        description="Practical steps, chosen by simple rules you can check yourself."
      />
      {!data && <LoadMessage error={error} onRetry={retry} />}
      {data?.profile === null && (
        <ProfilePrompt>
          Recommendations are based on your own numbers, so there is nothing to show until you add
          them.
        </ProfilePrompt>
      )}
      {data?.profile && (
        <>
          <h2>From your numbers</h2>
          <ul className="recommendation-list">
            {personal.map((item) => (
              <RecommendationCard key={item.id} recommendation={item} />
            ))}
          </ul>

          <h2>Good habits for everyone</h2>
          <ul className="recommendation-list">
            {habits.map((item) => (
              <RecommendationCard key={item.id} recommendation={item} />
            ))}
          </ul>

          <details className="rules">
            <summary>How these are chosen</summary>
            <ul>
              <li>An overdue payment today is high priority.</li>
              <li>Any missed payment in the last 12 months is high priority.</li>
              <li>Utilization above 30% is medium priority. Above 50% it is high priority.</li>
              <li>No missed payments and nothing overdue is recognised as going well.</li>
              <li>Good habits are shown to everyone.</li>
            </ul>
            <p>This is general education, not financial advice. Lenders use their own criteria.</p>
          </details>
        </>
      )}
    </div>
  )
}

export default RecommendationsPage
