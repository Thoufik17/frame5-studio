import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'

const reasons = [
  ['On-Time Delivery', 'We respect project timelines and work with clear delivery schedules.'],
  ['No Compromise on Quality', 'Every project receives attention to detail, professional execution and quality-focused review.'],
  ['Creative & Strategic Thinking', 'We combine creativity with business objectives to create meaningful digital experiences.'],
  ['One Studio. Multiple Solutions.', 'From creative production to digital marketing and software development, we provide integrated solutions.'],
  ['Client-Focused Approach', 'We understand individual business requirements and create solutions around client goals.'],
  ['Transparent Communication', 'Clear discussions, project updates and professional coordination throughout the process.'],
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="section why" aria-labelledby="why-h">
      <div className="wrap">
        <SectionHeading id="why-h" lines={['Why Businesses Choose FRAME5.']}>
          Creative thinking. Professional execution. Reliable results.
        </SectionHeading>
        <ol className="reasons">
          {reasons.map(([title, text], i) => (
            <Reveal as="li" key={title} className={i < 2 ? 'major' : ''} delay={(i % 2) * 0.1}>
              <span className="big-num">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
