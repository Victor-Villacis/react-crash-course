import './App.css'
import HeroSection from './components/HeroSection.jsx'
import PracticeCard from './components/PracticeCard.jsx'
import StateCounter from './components/StateCounter.jsx'
import TopicCard from './components/TopicCard.jsx'

const propExamples = [
  {
    eyebrow: 'Props example 1',
    title: 'Same component, different text',
    description:
      'Each TopicCard here is the same component. The title, description, and bullet list come in through props.',
    points: [
      'The parent component chooses the prop values.',
      'The child component reads those values.',
      'Changing the props changes the output.',
    ],
  },
  {
    eyebrow: 'Props example 2',
    title: 'Props make reuse practical',
    description:
      'Without props, each reusable card would be stuck showing the exact same content every time.',
    points: [
      'Props help one component fit multiple situations.',
      'Props are passed in from the parent.',
      'Props are a major reason components scale well.',
    ],
  },
  {
    eyebrow: 'Props example 3',
    title: 'Props are inputs, not component memory',
    description:
      'A child component receives props. It does not own them the way it owns its own state.',
    points: [
      'Props come from outside the component.',
      'State lives inside the component.',
      'This difference matters once the UI becomes interactive.',
    ],
  },
]

const counters = [
  {
    title: 'Warm-up clicks',
    description:
      'This counter starts at zero and changes only when its own button is clicked.',
    buttonLabel: 'Add one click',
  },
  {
    title: 'Practice clicks',
    description:
      'This is a separate component instance with separate state, even though it uses the same component file.',
    buttonLabel: 'Add one more',
  },
]

const practiceCards = [
  {
    title: 'Props card',
    level: 'Foundation',
    summary:
      'This card gets its title, level, summary, and prompt from the parent as props.',
    prompt: 'What part of this card comes from props?',
  },
  {
    title: 'State card',
    level: 'Interactive',
    summary:
      'This same component also tracks its own completion and idea count with local state.',
    prompt: 'What part of this card changes when you click?',
  },
]

function App() {
  return (
    <main className="shell">
      <HeroSection />

      <section className="grid comparison-grid">
        <article className="card">
          <p className="eyebrow">Quick split</p>
          <h2>Props come in from the parent</h2>
          <p className="lede lede-compact">
            Props are values a parent component passes into a child so that the
            child can render different content.
          </p>
        </article>

        <article className="card">
          <p className="eyebrow">Quick split</p>
          <h2>State lives inside the component</h2>
          <p className="lede lede-compact">
            State is the component&apos;s own changing memory. When state
            updates, React re-renders that component.
          </p>
        </article>
      </section>

      <section className="lesson-section">
        <div className="section-copy">
          <p className="eyebrow">Props first</p>
          <h2>One component, three different sets of props</h2>
          <p className="lede">
            All three cards below use the same <code>TopicCard</code>{' '}
            component. The content changes because the props change.
          </p>
        </div>

        <section className="grid">
          {propExamples.map((example) => (
            <TopicCard
              key={example.title}
              eyebrow={example.eyebrow}
              title={example.title}
              description={example.description}
              points={example.points}
            />
          ))}
        </section>
      </section>

      <section className="lesson-section">
        <div className="section-copy">
          <p className="eyebrow">State next</p>
          <h2>Two copies of the same counter, two separate states</h2>
          <p className="lede">
            These counters use one shared component file, but each instance owns
            its own <code>count</code> state.
          </p>
        </div>

        <section className="grid">
          {counters.map((counter) => (
            <StateCounter
              key={counter.title}
              title={counter.title}
              description={counter.description}
              buttonLabel={counter.buttonLabel}
            />
          ))}
        </section>
      </section>

      <section className="lesson-section">
        <div className="section-copy">
          <p className="eyebrow">Together</p>
          <h2>Props configure the card, state tracks the interaction</h2>
          <p className="lede">
            This is the clean combined mental model: props come in, state
            changes inside.
          </p>
        </div>

        <section className="grid">
          {practiceCards.map((card) => (
            <PracticeCard
              key={card.title}
              title={card.title}
              level={card.level}
              summary={card.summary}
              prompt={card.prompt}
            />
          ))}
        </section>
      </section>
    </main>
  )
}

export default App
