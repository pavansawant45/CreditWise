import { Link } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader.jsx'

function NotFoundPage() {
  return (
    <>
      <PageHeader title="Page not found" description="This address does not match any page." />
      <Link to="/">Go to the dashboard</Link>
    </>
  )
}

export default NotFoundPage
