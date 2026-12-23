function PageHeader({ title, description }) {
  return (
    <div className="page-header">
      <title>{`${title} | CreditWise`}</title>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  )
}

export default PageHeader
