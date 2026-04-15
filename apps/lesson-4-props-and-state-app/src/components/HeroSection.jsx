import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'

function HeroSection() {
  return (
    <section className="hero">
      <p className="eyebrow">Lesson 4</p>
      <div className="logo-row">
        <img src={viteLogo} className="logo-mark" alt="Vite logo" />
        <img src={reactLogo} className="logo-mark spin" alt="React logo" />
      </div>
      <h1>Props bring data in. State tracks what changes.</h1>
      <p className="lede">
        Props are values passed into a component. State is data the component
        remembers and updates over time. This lesson shows each idea on its own
        first, then puts them together.
      </p>
    </section>
  )
}

export default HeroSection
