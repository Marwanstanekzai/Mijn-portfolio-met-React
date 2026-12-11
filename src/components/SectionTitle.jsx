// Klein herbruikbaar component voor de titel boven elke sectie
export default function SectionTitle({ nummer, titel }) {
  return (
    <div className="section-head">
      <span className="section-num">{nummer}</span>
      <h2 className="section-title">
        <span className="mono accent">{nummer}.</span> {titel}
      </h2>
    </div>
  )
}
