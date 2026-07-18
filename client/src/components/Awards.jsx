import { useCollection } from '../useCollection.js'
import { Rosette, RoseVine } from './Decor.jsx'

export default function Awards() {
  const awards = useCollection('awards')

  return (
    <section className="section">
      <p className="script-line reveal">ribbons pinned to the cottage wall</p>
      <h2 className="section-title reveal reveal-1">Ribbons & Awards</h2>
      <RoseVine className="divider reveal reveal-1" />

      <div className="awards-list">
        {awards.map((a, i) => (
          <a
            key={a.title}
            className={`award-card reveal reveal-${Math.min(i + 2, 5)}`}
            href={a.link}
          >
            <Rosette size={36} className="award-rosette" />
            <div className="award-body">
              <h3 className="award-title">{a.title}</h3>
              <p className="award-meta">
                <span className="award-kind">{a.kind}</span>
                <span>{a.project}</span>
                <span>{a.date}</span>
              </p>
              <p className="award-description">{a.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
