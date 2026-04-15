import { useState } from 'react'

function PracticeCard({ title, level, summary, prompt }) {
  const [ideaCount, setIdeaCount] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  return (
    <article className="card">
      <p className="eyebrow">Props + state</p>
      <div className="practice-meta">
        <span className="pill">{level}</span>
        <span className="pill pill-muted">{isComplete ? 'Complete' : 'In progress'}</span>
      </div>
      <h2>{title}</h2>
      <p className="lede lede-compact">{summary}</p>
      <div className="prompt-box">
        <p>{prompt}</p>
      </div>
      <div className="button-row">
        <button
          className="demo-button demo-button-accent"
          onClick={() => setIdeaCount((currentCount) => currentCount + 1)}
        >
          Add idea ({ideaCount})
        </button>
        <button
          className="demo-button demo-button-outline"
          onClick={() => setIsComplete((currentValue) => !currentValue)}
        >
          {isComplete ? 'Mark incomplete' : 'Mark complete'}
        </button>
      </div>
      <p className="status-text">
        Props stay the same unless the parent changes them. State changed here
        when the buttons were clicked.
      </p>
    </article>
  )
}

export default PracticeCard
