import SectionHeading from '../components/SectionHeading.jsx'
import ClientCard from '../components/ClientCard.jsx'
import { clients } from '../data/clients.js'

export default function Portfolio() {
  return (
    <section id="work" className="section" aria-labelledby="work-h">
      <div className="wrap">
        <SectionHeading id="work-h" lines={['Real Businesses.', 'Creative Possibilities.']}>
          Client brands we feature. Open a profile to learn about each business.
        </SectionHeading>
        <ul className="clients">
          {clients.map((c, i) => <ClientCard key={c.slug} client={c} delay={i * 0.1} />)}
        </ul>
      </div>
    </section>
  )
}
