import { useState } from 'react'
import LoadMessage from '../components/common/LoadMessage.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import ProfileForm from '../components/profile/ProfileForm.jsx'
import { useLoadData } from '../hooks/useLoadData.js'
import { getProfile } from '../services/profileService.js'
import '../styles/profile.css'

async function loadProfile() {
  return { profile: await getProfile() }
}

function ProfilePage() {
  const { data, error, retry } = useLoadData(loadProfile)
  const [hasSaved, setHasSaved] = useState(false)

  const isFirstTime = data?.profile === null && !hasSaved

  return (
    <div className="narrow-page">
      <PageHeader
        title="Financial Profile"
        description={
          isFirstTime
            ? 'You have not created a profile yet. Enter your details to see your own dashboard and advice.'
            : 'Keep your details up to date. Each change is added to your progress history.'
        }
      />
      {!data && <LoadMessage error={error} onRetry={retry} />}
      {data && <ProfileForm profile={data.profile} onSaved={() => setHasSaved(true)} />}
      <p className="page-note">
        CreditWise saves the details you enter. There is no login, so anyone who can open
        this app can see and change them. CreditWise does not contact any credit bureau.
      </p>
    </div>
  )
}

export default ProfilePage
