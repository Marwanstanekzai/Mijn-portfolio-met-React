import { profiel } from '../data.js'
import Typewriter from './Typewriter.jsx'

export default function Hero() {
  return (
    <section id="top" className="hero">
      {/* Decoratieve achtergrond: raster + gloeiende vlekken */}
      <div className="hero-bg" aria-hidden="true">
        <div className="glow glow-1" />
        <div className="glow glow-2" />
      </div>

      <div className="container hero-grid">
        <div className="hero-text">
          {profiel.opZoekNaarStage && (
            <p className="badge">
              <span className="dot" /> Beschikbaar voor stage
            </p>
          )}
          <p className="mono accent">Hallo, ik ben</p>
          <h1 className="gradient-text">{profiel.naam}</h1>
          <h2 className="hero-sub">
            <Typewriter woorden={profiel.rollen} />
          </h2>
          <p className="hero-intro">{profiel.intro}</p>

          <div className="hero-buttons">
            <a href="#projecten" className="btn btn-primary">Bekijk mijn projecten</a>
            <a href="#contact" className="btn btn-outline">Neem contact op</a>
          </div>

          <ul className="stats">
            {profiel.stats.map((s) => (
              <li key={s.label}>
                <strong>{s.waarde}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="avatar-wrap" aria-hidden="true">
          <div className="avatar-ring" />
          {/* De foto staat in de map public/ – bestanden daar kun je gebruiken met "/naam" */}
          <img src="/foto.jpg" alt={profiel.naam} className="avatar avatar-foto" />
          <div className="avatar-glow" />
          <span className="float-tag tag-1">&lt;React /&gt;</span>
          <span className="float-tag tag-2">{'{ JS }'}</span>
          <span className="float-tag tag-3">Laravel</span>
        </div>
      </div>

      <a href="#over-mij" className="scroll-hint" aria-label="Scroll naar beneden">
        <span />
      </a>
    </section>
  )
}
