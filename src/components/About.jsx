import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import { overMij, profiel } from '../data.js'

export default function About() {
  return (
    <section id="over-mij" className="section">
      <div className="container">
        <Reveal>
          <SectionTitle nummer="01" titel="Over mij" />
        </Reveal>
        <div className="about-grid">
          <Reveal>
            {overMij.map((alinea, i) => (
              <p key={i}>{alinea}</p>
            ))}
          </Reveal>

          <Reveal delay={150}>
            {/* Een code-editor venster als visueel element */}
            <div className="editor">
              <div className="editor-bar">
                <span className="c-red" /><span className="c-yellow" /><span className="c-green" />
                <p className="mono muted">marwan.js</p>
              </div>
              <pre className="editor-code"><code>
<span className="k">const</span> <span className="v">marwan</span> = {'{'}{'\n'}
{'  '}opleiding: <span className="s">"Software Development"</span>,{'\n'}
{'  '}niveau: <span className="n">4</span>,{'\n'}
{'  '}jaar: <span className="n">2</span>,{'\n'}
{'  '}woonplaats: <span className="s">"{profiel.woonplaats}"</span>,{'\n'}
{'  '}zoekt: <span className="s">"stageplek"</span>,{'\n'}
{'  '}motivatie: <span className="n">Infinity</span>,{'\n'}
{'}'};
              </code></pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
