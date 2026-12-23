import { Link } from 'react-router-dom'

function Logo() {
  return (
    <Link to="/" className="logo">
      <img src="/favicon.svg" alt="" width="30" height="30" />
      CreditWise
    </Link>
  )
}

export default Logo
