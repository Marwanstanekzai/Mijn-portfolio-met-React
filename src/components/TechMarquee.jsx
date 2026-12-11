// Een oneindig rollende balk met technologieën.
// De lijst staat er 2x in, zodat de animatie naadloos doorloopt.
const tech = ['React', 'Vue', 'JavaScript', 'HTML', 'CSS', 'PHP', 'Laravel', 'Tailwind CSS', 'MySQL', 'Git', 'GitHub', 'Figma', 'Vite', 'PHPUnit', 'E-commerce']

export default function TechMarquee() {
  const dubbel = [...tech, ...tech]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {dubbel.map((naam, i) => (
          <span key={i} className="marquee-item">
            <span className="marquee-star">✦</span> {naam}
          </span>
        ))}
      </div>
    </div>
  )
}
