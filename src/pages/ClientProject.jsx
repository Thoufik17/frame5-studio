import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import ClientDetails from '../components/ClientDetails.jsx'
import { clients } from '../data/clients.js'

export default function ClientProject({ enquire }) {
  const { slug } = useParams()
  const client = clients.find((c) => c.slug === slug)

  useEffect(() => { document.title = `${client?.name || 'Not found'} | FRAME5 Studio` }, [client])

  return (
    <div className="wrap page">
      <Link to="/" state={{ scrollTo: 'work' }} className="textlink">Back to Our Work</Link>
      {client
        ? <ClientDetails client={client} onEnquire={() => enquire()} />
        : <h1>That client profile doesn’t exist.</h1>}
    </div>
  )
}
