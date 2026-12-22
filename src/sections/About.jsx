import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import ServiceThumb from '../components/ServiceThumb.jsx'

const caps = [
  ['01', 'Creative Media', 'Professional content creation, editing and visual storytelling.', 1],
  ['02', 'Digital Growth', 'Digital marketing, advertising and business promotion.', 6],
  ['03', 'Smart Solutions', 'Website development, software solutions and business management systems.', 9],
]

export default function About() {
  return (
    <section id="about" className="section alt" aria-labelledby="about-h">
      <div className="wrap split">
        <div>
          <SectionHeading id="about-h" lines={['More Than Creative.', 'We Build Digital Possibilities.']} />
          <Reveal as="p" className="lead">
            FRAME5 Studio is a creative media and digital solutions agency based in Kumbakonam, Tamil Nadu. We bring together creative production, strategic marketing and modern technology to help businesses strengthen their identity and grow their presence.
          </Reveal>
        </div>
        <ol className="caps">
          {caps.map(([n, title, text, art], i) => (
            <Reveal as="li" key={n} delay={i * 0.1}>
              <span className="big-num">{n}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
              <ServiceThumb n={art} />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
