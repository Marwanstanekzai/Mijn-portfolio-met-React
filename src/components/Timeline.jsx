import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'

// Herbruikbaar component: gebruikt voor Opleidingen én Werkervaring.
// De gegevens komen binnen via "props" (id, nummer, titel, items).
export default function Timeline({ id, nummer, titel, items, alt }) {
  return (
    <section id={id} className={alt ? 'section section-alt' : 'section'}>
      <div className="container">
        <Reveal>
          <SectionTitle nummer={nummer} titel={titel} />
        </Reveal>
        <ol className="timeline">
          {items.map((item, i) => (
            <li key={item.titel} className="timeline-item">
              <span className="timeline-dot" />
              <Reveal delay={i * 120}>
                <div className="card timeline-card">
                  <p className="mono accent">{item.periode}</p>
                  <h3>{item.titel}</h3>
                  <p className="plek">{item.plek}</p>
                  <p className="muted">{item.beschrijving}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
