import ClientLogo from './ClientLogo.jsx'
import Button from './Button.jsx'

export default function ClientDetails({ client, onEnquire, titleAs: Title = 'h1' }) {
  return (
    <article className="details">
      <header className="details-head">
        <ClientLogo client={client} size="lg" />
        <div>
          <Title id="client-title">{client.name}</Title>
          <p className="client-cat">{client.category}</p>
        </div>
      </header>
      <p className="lead">{client.summary}</p>

      {client.highlights.length > 0 && (
        <section>
          <h3>What the business offers</h3>
          <ul className="ticks">{client.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </section>
      )}

      <section>
        <h3>Services provided by FRAME5 Studio</h3>
        {client.services.length
          ? <ul className="ticks">{client.services.map((s) => <li key={s}>{s}</li>)}</ul>
          : <p className="muted">Details of the services delivered will be published once confirmed with the client.</p>}
      </section>

      <section>
        <h3>{client.gallery.length ? 'Completed work' : 'Portfolio showcase'}</h3>
        {client.gallery.length ? (
          <div className="gallery">{client.gallery.map((g) => <img key={g.src} src={g.src} alt={g.alt} loading="lazy" />)}</div>
        ) : (
          <div className="gallery">
              <figure className="frame">
                <ClientLogo client={client} size="lg" />
                <figcaption>Client’s brand identity, shown for reference. It is not presented as FRAME5 work.</figcaption>
              </figure>
              <div className="frame empty">Completed project images will appear here once approved for publishing.</div>
          </div>
        )}
      </section>

      <Button onClick={onEnquire}>Enquire about similar work</Button>
    </article>
  )
}
