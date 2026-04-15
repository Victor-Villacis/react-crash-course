import { useState } from 'react'
import './App.css'
import DemoButton from './components/DemoButton.jsx'
import HeroSection from './components/HeroSection.jsx'
import TopicCard from './components/TopicCard.jsx'

const organizationPoints = [
  'One component per file keeps code easier to scan.',
  'A components folder helps group reusable UI pieces.',
  'App.jsx stays cleaner when layout is split into smaller parts.',
]

const reusePoints = [
  'The same component can be rendered more than once.',
  'Uppercase names tell React this is a custom component.',
  'Props help one component adapt to different situations.',
]

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="shell">
      <HeroSection />

      <section className="grid">
        <TopicCard
          title="How components stay organized"
          description="A growing app becomes easier to manage when UI pieces move into their own files."
          points={organizationPoints}
        />
        <TopicCard
          title="Why components are reusable"
          description="React lets the same component appear in more than one place instead of repeating the same markup."
          points={reusePoints}
        />
      </section>

      <section className="card button-demo">
        <p className="eyebrow">Lesson 3</p>
        <h2>One button component, reused three times</h2>
        <p className="lede lede-compact">
          All three buttons below come from the same file:
          <code>src/components/DemoButton.jsx</code>
        </p>

        <div className="button-row">
          <DemoButton label="Save draft" />
          <DemoButton label="Preview lesson" tone="outline" />
          <DemoButton
            label={`Count is ${count}`}
            tone="accent"
            onClick={() => setCount((currentCount) => currentCount + 1)}
          />
        </div>

        <div className="code-callout">
          <p className="code-label">App import</p>
          <pre><code>import DemoButton from './components/DemoButton.jsx'</code></pre>
        </div>
      </section>
    </main>
  )
}

export default App
