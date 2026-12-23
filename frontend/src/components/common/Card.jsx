// White box with a title. `action` is optional content shown beside the title.
function Card({ title, action, className = '', children }) {
  return (
    <section className={`card ${className}`}>
      <div className="card-header">
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export default Card
