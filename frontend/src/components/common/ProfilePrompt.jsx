import { Link } from 'react-router-dom'

// Shown when no financial profile has been saved yet
function ProfilePrompt({ children }) {
  return (
    <section className="card profile-prompt">
      <h2>You have not created a financial profile yet</h2>
      <p>{children}</p>
      <Link to="/profile" className="button">
        Create your profile
      </Link>
    </section>
  )
}

export default ProfilePrompt
