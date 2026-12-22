import Reveal from './Reveal.jsx'

export default function SectionHeading({ lines, children, id }) {
  return (
    <Reveal className="heading">
      <h2 id={id}>{lines.map((l) => <span key={l}>{l} </span>)}</h2>
      {children && <p>{children}</p>}
    </Reveal>
  )
}
