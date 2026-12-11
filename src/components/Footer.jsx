import { profiel } from '../data.js'

export default function Footer() {
  // Het jaartal wordt automatisch bijgewerkt
  const jaar = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#top" className="logo">
          <span className="accent">&lt;</span>Marwan<span className="accent"> /&gt;</span>
        </a>
        <p className="mono muted">
          © {jaar} {profiel.naam} · Gebouwd met React ♥
        </p>
        <div className="footer-links">
          <a href={profiel.github} target="_blank" rel="noreferrer">GitHub</a>
          {/* LinkedIn-knop alleen tonen als de link ingevuld is */}
          {profiel.linkedin && (
            <a href={profiel.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          )}
          <a href={`mailto:${profiel.email}`}>E-mail</a>
        </div>
      </div>
    </footer>
  )
}
