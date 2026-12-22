import { useState } from 'react'

// Circular logo with an initials fallback, so a missing file never shows a broken image.
export default function ClientLogo({ client, size = 'md' }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className={`logo-circle logo-${size}`}>
      {client.logo && !failed
        ? <img src={client.logo} alt={`${client.name} logo`} onError={() => setFailed(true)} />
        : <span className="initials" role="img" aria-label={`${client.name} initials`}>{client.initials}</span>}
    </span>
  )
}
