import { Link, useLocation } from 'react-router-dom'
import ClientLogo from './ClientLogo.jsx'
import Reveal from './Reveal.jsx'

export default function ClientCard({ client, delay }) {
  const location = useLocation()
  return (
    <Reveal as="li" delay={delay}>
      <Link className="client" to={`/work/${client.slug}`} state={{ background: location }} data-slug={client.slug}>
        <ClientLogo client={client} />
        <h3>{client.name}</h3>
        <p className="client-cat">{client.category}</p>
        <p>{client.summary}</p>
        <span className="textlink">View profile</span>
      </Link>
    </Reveal>
  )
}
