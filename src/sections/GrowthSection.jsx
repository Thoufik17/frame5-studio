import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'

const areas = [
  'Build a stronger digital identity.',
  'Reach relevant potential customers.',
  'Create professional promotional content.',
  'Improve online business presence.',
  'Generate business enquiries through targeted campaigns.',
  'Establish a professional digital presence.',
]

export default function GrowthSection({ goTo }) {
  return (
    <section id="growth" className="growth" aria-labelledby="growth-h">
      <div className="wrap growth-grid">
        <Reveal>
          <h2 id="growth-h">Make Your Business More Visible.</h2>
          <p>Good work deserves to be seen. We plan the content, the audience and the channel together.</p>
          <Button variant="dark" onClick={() => goTo('contact')}>Grow Your Business With Us</Button>
        </Reveal>
        <ul>{areas.map((a, i) => <Reveal as="li" key={a} delay={i * 0.06}>{a}</Reveal>)}</ul>
      </div>
    </section>
  )
}
