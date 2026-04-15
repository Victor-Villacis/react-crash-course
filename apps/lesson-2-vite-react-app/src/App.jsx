import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const setupPoints = [
  'index.html still starts the page in the browser.',
  'src/main.jsx mounts React into the root div.',
  'src/App.jsx holds the page UI for this lesson.',
]

const toolingPoints = [
  'npm create vite scaffolds the project files.',
  'npm install downloads React, Vite, and other packages.',
  'npm run dev starts the Vite dev server with fast updates.',
]

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Lesson 2</p>
        <div className="logo-row">
          <img src={viteLogo} className="logo-mark" alt="Vite logo" />
          <img src={reactLogo} className="logo-mark spin" alt="React logo" />
        </div>
        <h1>Vite gives React a real app workflow</h1>
        <p className="lede">
          This app stays intentionally simple so the focus can stay on npm,
          files, scripts, the dev server, and how React gets mounted into a
          real project.
        </p>
      </section>

      <section className="grid">
        <article className="card">
          <p className="eyebrow">App structure</p>
          <h2>What to open first</h2>
          <ul className="detail-list">
            {setupPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <p className="eyebrow">Tooling flow</p>
          <h2>Why Vite matters here</h2>
          <ul className="detail-list">
            {toolingPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="card callout">
        <p className="eyebrow">Command</p>
        <h2>Scaffold, install, then start the dev server</h2>
        <pre className="code-block"><code>npm create vite@latest apps/lesson-2-vite-react-app -- --template react</code></pre>
        <p className="lede lede-compact">
          Lesson 2 is about what this command creates and how the project runs.
          The UI is kept in one main file on purpose.
        </p>
      </section>

      <section className="card callout">
        <p className="eyebrow">HMR demo</p>
        <h2>Edit `App.jsx` and watch the page update</h2>
        <p className="lede lede-compact">
          Vite keeps the feedback loop fast while React keeps the UI stateful.
        </p>
        <button
          className="demo-button"
          onClick={() => setCount((currentCount) => currentCount + 1)}
        >
          Count is {count}
        </button>
      </section>

      <section className="card callout">
        <p className="eyebrow">Bridge</p>
        <h2>Lesson 3 introduces `src/components/`</h2>
        <p className="lede lede-compact">
          This Lesson 2 app does not have a components folder yet. The next
          lesson uses a separate app so students can see the before-and-after
          structure clearly.
        </p>
      </section>
    </main>
  )
}

export default App
