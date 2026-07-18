import { useCollection } from '../useCollection.js'
import { RoseVine, projectIcons, Strawberry } from './Decor.jsx'

export default function Projects() {
  const projects = useCollection('projects')

  return (
    <section className="section">
      <p className="script-line reveal">a basketful of things I lovingly made</p>
      <h2 className="section-title reveal reveal-1">My Little Projects</h2>
      <RoseVine className="divider reveal reveal-1" />

      <div className="projects-grid">
        {projects.map((p, i) => {
          const Icon = projectIcons[p.icon] ?? Strawberry
          return (
            <article
              key={p.title}
              className={`project-card reveal reveal-${Math.min(i + 2, 5)}`}
            >
              <div className="project-medallion">
                <Icon />
              </div>
              <h3 className="project-title">{p.title}</h3>
              <p className="script-caption">{p.tagline}</p>
              <p className="project-description">{p.description}</p>
              <a className="btn" href={p.link}>
                Visit the garden
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}
