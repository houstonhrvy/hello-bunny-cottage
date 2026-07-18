import { useCollection } from '../useCollection.js'
import { Sparkle } from './Decor.jsx'

export default function Awards() {
  const awards = useCollection('awards')

  return (
    <section className="section" id="awards">
      <h2 className="section-title">
        <Sparkle size={28} /> Ribbons & Awards <Sparkle size={28} />
      </h2>
      <p className="section-blurb">Shiny little ribbons pinned to the cottage wall. 🏵️</p>
      <div className="awards-list">
        {awards.map((a) => (
          <a key={a.title} className="award-card" href={a.link}>
            <div className="award-medal">🏅</div>
            <div className="award-body">
              <h3 className="award-title">{a.title}</h3>
              <p className="award-meta">
                <span className="award-kind">{a.kind}</span> · {a.project} · {a.date}
              </p>
              <p className="award-description">{a.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
