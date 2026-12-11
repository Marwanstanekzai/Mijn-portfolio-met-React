import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import { projecten } from '../data.js'

export default function Projects() {
  return (
    <section id="projecten" className="section">
      <div className="container">
        <Reveal>
          <SectionTitle nummer="03" titel="Projecten" />
        </Reveal>
        <div className="projects-grid">
          {projecten.map((project, i) => (
            <Reveal key={project.titel} delay={i * 120}>
              <article className="card project-card">
                {/* Bovenkant van de kaart: een screenshot als die er is, anders een mooi kleurvlak */}
                <div className={`project-visual v${(i % 3) + 1}`}>
                  {project.afbeelding ? (
                    <img src={project.afbeelding} alt={project.titel} />
                  ) : (
                    <span className="project-index">0{i + 1}</span>
                  )}
                </div>

                <div className="project-body">
                  <h3>{project.titel}</h3>
                  <p>{project.beschrijving}</p>

                  {project.mijnBijdrage && (
                    <p className="contribution">
                      <strong>Mijn bijdrage:</strong> {project.mijnBijdrage}
                    </p>
                  )}

                  <ul className="tags">
                    {project.tech.map((t) => (
                      <li key={t} className="tag">{t}</li>
                    ))}
                  </ul>

                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
