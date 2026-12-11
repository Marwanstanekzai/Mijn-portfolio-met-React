import { useEffect, useRef, useState } from 'react'

// Laat alles wat je erin zet zachtjes "invliegen" zodra het in beeld scrollt.
// Gebruik: <Reveal> ... </Reveal>   (optioneel: delay={200} in milliseconden)
export default function Reveal({ children, delay = 0 }) {
  const ref = useRef(null)
  const [zichtbaar, setZichtbaar] = useState(false)

  useEffect(() => {
    // IntersectionObserver kijkt of een element in beeld is
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setZichtbaar(true)
          observer.disconnect() // één keer animeren is genoeg
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={zichtbaar ? 'reveal visible' : 'reveal'}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
