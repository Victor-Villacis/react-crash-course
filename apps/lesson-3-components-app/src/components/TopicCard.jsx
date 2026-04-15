function TopicCard({ title, description, points }) {
  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="lede lede-compact">{description}</p>
      <ul className="detail-list">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  )
}

export default TopicCard
