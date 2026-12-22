import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import logo from '../assets/logos/frame5-logo.png'
import Button from '../components/Button.jsx'
import StudioCanvas from '../components/StudioCanvas.jsx'

const lines = ['Creative Ideas.', 'Powerful Digital Experiences.', 'Real Business Growth.']
const values = ['Creative Excellence', 'Strategic Marketing', 'Quality Execution', 'Reliable Delivery', 'Business-Focused Solutions']
const up = (delay) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.55 } })

export default function Hero({ goTo }) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const shift = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 60])

  return (
    <>
      <section id="home" className="hero">
        <div className="hero-light" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div>
            <motion.img {...up(0.05)} src={logo} alt="FRAME5 Studio" width="751" height="234" className="hero-logo" />
            <h1>
              {lines.map((line, i) => (
                <span className="mask" key={line}>
                  <motion.span initial={{ y: '105%' }} animate={{ y: 0 }}
                    transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}>{line} </motion.span>
                </span>
              ))}
            </h1>
            <motion.p {...up(0.55)} className="lead">
              We help businesses build stronger brands, create impactful content, reach the right audience and grow through creative media and smart digital solutions.
            </motion.p>
            <motion.div {...up(0.68)} className="actions">
              <Button onClick={() => goTo('contact')}>Start Your Project</Button>
              <Button variant="line" onClick={() => goTo('work')}>Explore Our Work</Button>
            </motion.div>
          </div>
          <motion.div style={{ y: shift }} className="hero-visual">
            <motion.div {...up(0.35)}><StudioCanvas /></motion.div>
          </motion.div>
        </div>
      </section>
      <div className="strip">
        <ul className="wrap">
          {values.map((v, i) => (
            <motion.li key={v} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>{v}</motion.li>
          ))}
        </ul>
      </div>
    </>
  )
}
