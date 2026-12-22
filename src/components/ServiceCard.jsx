import ServiceThumb from './ServiceThumb.jsx'
import Reveal from './Reveal.jsx'

export default function ServiceCard({ service, delay, onEnquire }) {
  return (
    <Reveal as="li" className="service" delay={delay}>
      <div className="service-art"><ServiceThumb n={service.n} /></div>
      <div className="service-body">
        <h4><span className="num">{String(service.n).padStart(2, '0')}</span>{service.title}</h4>
        <p>{service.text}</p>
        <p className="benefit">{service.benefit}</p>
        <button type="button" className="textlink" onClick={() => onEnquire(service.title)}>
          Enquire<span className="sr-only"> about {service.title}</span>
        </button>
      </div>
    </Reveal>
  )
}
