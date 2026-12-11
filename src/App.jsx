import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TechMarquee from './components/TechMarquee.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Timeline from './components/Timeline.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import { opleidingen, werkervaring } from './data.js'

// App is het "hoofdcomponent": hier zet je alle onderdelen onder elkaar
export default function App() {
  // Licht of donker thema. We onthouden de keuze in localStorage.
  const [thema, setThema] = useState(() => {
    try { return localStorage.getItem('thema') || 'dark' } catch { return 'dark' }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', thema)
    try { localStorage.setItem('thema', thema) } catch { /* niet erg */ }
  }, [thema])

  // Muispositie bijhouden voor het "spotlight"-effect (achtergrond + kaarten)
  useEffect(() => {
    function onMove(e) {
      document.documentElement.style.setProperty('--mouse-x', e.clientX + 'px')
      document.documentElement.style.setProperty('--mouse-y', e.clientY + 'px')
      // Voor elke kaart: waar staat de muis ten opzichte van die kaart?
      document.querySelectorAll('.card').forEach((kaart) => {
        const r = kaart.getBoundingClientRect()
        kaart.style.setProperty('--x', e.clientX - r.left + 'px')
        kaart.style.setProperty('--y', e.clientY - r.top + 'px')
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div className="spotlight" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <Navbar thema={thema} wisselThema={() => setThema(thema === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        {/* Timeline gebruiken we twee keer, met andere gegevens (props) */}
        <Timeline id="opleidingen" nummer="04" titel="Opleidingen" items={opleidingen} alt />
        <Timeline id="werkervaring" nummer="05" titel="Werkervaring" items={werkervaring} />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
