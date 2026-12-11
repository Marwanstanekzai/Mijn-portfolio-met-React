import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import { skills } from '../data.js'

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <Reveal>
          <SectionTitle nummer="02" titel="Skills" />
        </Reveal>
        <div className="skills-grid">
          {skills.map((groep, i) => (
            <Reveal key={groep.categorie} delay={i * 100}>
              <div className="card">
                <span className="card-icon">{groep.icoon}</span>
                <h3>{groep.categorie}</h3>
                <ul className="tags">
                  {groep.items.map((item) => (
                    <li key={item} className="tag">{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
