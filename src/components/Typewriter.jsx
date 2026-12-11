import { useEffect, useState } from 'react'

// Typt woorden letter voor letter, wist ze weer en gaat door naar het volgende woord
export default function Typewriter({ woorden }) {
  const [index, setIndex] = useState(0)     // welk woord
  const [tekst, setTekst] = useState('')    // wat er nu op het scherm staat
  const [wissen, setWissen] = useState(false)

  useEffect(() => {
    const woord = woorden[index]
    let snelheid = wissen ? 40 : 90

    if (!wissen && tekst === woord) snelheid = 1800 // even wachten als het woord af is
    if (wissen && tekst === '') snelheid = 300

    const timer = setTimeout(() => {
      if (!wissen && tekst === woord) {
        setWissen(true)
      } else if (wissen && tekst === '') {
        setWissen(false)
        setIndex((index + 1) % woorden.length)
      } else {
        setTekst(wissen ? woord.slice(0, tekst.length - 1) : woord.slice(0, tekst.length + 1))
      }
    }, snelheid)

    return () => clearTimeout(timer)
  }, [tekst, wissen, index, woorden])

  return (
    <span className="typewriter">
      {tekst}
      <span className="cursor">|</span>
    </span>
  )
}
