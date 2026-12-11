import { useEffect, useState } from 'react'

const links = [
  { href: '#over-mij', label: 'Over mij' },
  { href: '#skills', label: 'Skills' },
  { href: '#projecten', label: 'Projecten' },
  { href: '#opleidingen', label: 'Opleidingen' },
  { href: '#werkervaring', label: 'Werkervaring' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ thema, wisselThema }) {
  const [open, setOpen] = useState(false)       // mobiel menu open/dicht
  const [voortgang, setVoortgang] = useState(0) // hoe ver je gescrold hebt (0-100)
  const [gescrold, setGescrold] = useState(false)

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setVoortgang(max > 0 ? (window.scrollY / max) * 100 : 0)
      setGescrold(window.scrollY > 20)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={gescrold ? 'navbar scrolled' : 'navbar'}>
      <div className="container navbar-inner">
        <a href="#top" className="logo">
          <span className="accent">&lt;</span>Marwan<span className="accent"> /&gt;</span>
        </a>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map((link, i) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              <span className="mono accent nav-num">0{i + 1}.</span> {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          {/* Knop om te wisselen tussen licht en donker */}
          <button
            className="theme-toggle"
            onClick={wisselThema}
            aria-label={thema === 'dark' ? 'Licht thema' : 'Donker thema'}
          >
            {thema === 'dark' ? '☀' : '☾'}
          </button>
          <button
            className="menu-toggle"
            aria-label="Menu openen"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      {/* Voortgangsbalk onderaan de navbar */}
      <div className="progress" style={{ width: `${voortgang}%` }} />
    </header>
  )
}
