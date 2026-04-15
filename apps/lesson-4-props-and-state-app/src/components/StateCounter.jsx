import { useState } from 'react'

function StateCounter({ title, description, buttonLabel }) {
  const [count, setCount] = useState(0)

  return (
    <article className="card">
      <p className="eyebrow">State demo</p>
      <h2>{title}</h2>
      <p className="lede lede-compact">{description}</p>
      <p className="metric-label">Current count</p>
      <p className="metric-value">{count}</p>
      <div className="button-row">
        <button
          className="demo-button demo-button-accent"
          onClick={() => setCount((currentCount) => currentCount + 1)}
        >
          {buttonLabel}
        </button>
        <button
          className="demo-button demo-button-outline"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </article>
  )
}

export default StateCounter
