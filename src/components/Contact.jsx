import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import { profiel } from '../data.js'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <div className="contact-box">
            <SectionTitle nummer="06" titel="Contact" />
            <h3 className="contact-heading gradient-text">Op zoek naar een stagiair?</h3>
            <p>
              Ik ben op zoek naar een stageplek als software developer.
              Heeft u een plek of wilt u meer weten? Stuur me gerust een bericht!
            </p>
            <a href={`mailto:${profiel.email}`} className="btn btn-primary">
              Stuur een e-mail ✉
            </a>
            <div className="socials">
              <a href={profiel.github} target="_blank" rel="noreferrer">GitHub</a>
              {/* LinkedIn-knop alleen tonen als de link ingevuld is */}
              {profiel.linkedin && (
                <a href={profiel.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
