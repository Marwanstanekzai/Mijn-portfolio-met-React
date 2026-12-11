import { useEffect, useState } from 'react'

// Ronde knop rechtsonder die verschijnt als je een stuk naar beneden bent gescrold
export default function BackToTop() {
  const [zichtbaar, setZichtbaar] = useState(false)

  useEffect(() => {
    const onScroll = () => setZichtbaar(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a href="#top" className={zichtbaar ? 'to-top show' : 'to-top'} aria-label="Terug naar boven">
      ↑
    </a>
  )
}
