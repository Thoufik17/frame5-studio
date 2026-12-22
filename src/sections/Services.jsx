import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import Button from '../components/Button.jsx'
import { categories } from '../data/services.js'
import { scrollToId } from '../utils.js'

export default function Services({ enquire }) {
  return (
    <section id="services" className="section" aria-labelledby="services-h">
      <div className="wrap">
        <SectionHeading id="services-h" lines={['What we do']}>
          Fifteen services in four groups. Choose one, or combine them under one studio.
        </SectionHeading>
        <nav className="cat-nav" aria-label="Service categories">
          {categories.map((c) => <button type="button" key={c.id} onClick={() => scrollToId(`cat-${c.id}`)}>{c.title}</button>)}
        </nav>
        {categories.map((c, i) => (
          <div className="category" id={`cat-${c.id}`} key={c.id}>
            <div className="cat-head">
              <span className="big-num">0{i + 1}</span>
              <h3>{c.title}</h3>
              <p>{c.intro}</p>
            </div>
            <ul className="services">
              {c.services.map((s, j) => <ServiceCard key={s.n} service={s} delay={(j % 2) * 0.08} onEnquire={enquire} />)}
            </ul>
          </div>
        ))}
        <div className="cta-row">
          <p>Not sure which service you need? Tell us what your business is trying to do.</p>
          <Button onClick={() => enquire()}>Discuss your requirement</Button>
        </div>
      </div>
    </section>
  )
}
