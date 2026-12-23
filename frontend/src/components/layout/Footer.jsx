import ConnectionStatus from './ConnectionStatus.jsx'

function Footer() {
  return (
    <footer className="footer">
      <p>
        CreditWise is an educational tool. It does not calculate or provide an official CIBIL or
        credit bureau score.
      </p>
      <ConnectionStatus />
    </footer>
  )
}

export default Footer
