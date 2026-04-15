import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'

function HeroSection() {
  return (
    <section className="hero">
      <p className="eyebrow">Lesson 3</p>
      <div className="logo-row">
        <img src={viteLogo} className="logo-mark" alt="Vite logo" />
        <img src={reactLogo} className="logo-mark spin" alt="React logo" />
      </div>
      <h1>Components make React easier to grow</h1>
      <p className="lede">
        A component is a reusable piece of UI. React components start with an
        uppercase name because React needs to tell custom components apart from
        normal HTML tags like <code>button</code> and <code>section</code>.
      </p>
    </section>
  )
}

export default HeroSection
