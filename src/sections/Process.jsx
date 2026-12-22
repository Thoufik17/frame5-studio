import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'

const steps = [
  ['Discover', 'Understand the client’s business, requirements and goals.'],
  ['Strategize', 'Prepare the creative direction and execution plan.'],
  ['Create & Execute', 'Develop, produce and implement the solution.'],
  ['Deliver & Support', 'Review the work, deliver the project and coordinate further support.'],
]

export default function Process() {
  return (
    <section id="process" className="section alt" aria-labelledby="process-h">
      <div className="wrap">
        <SectionHeading id="process-h" lines={['How a project runs']} />
        <div className="timeline">
          <motion.i className="track" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1 }} />
          <ol>
            {steps.map(([title, text], i) => (
              <Reveal as="li" key={title} delay={i * 0.15}>
                <span className="step">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
