import { useCollection } from '../useCollection.js'
import { Bow } from './Decor.jsx'

export default function Projects() {
  const projects = useCollection('projects')

  return (
    <section className="section" id="projects">
      <h2 className="section-title">
        <Bow size={40} /> My Little Projects
      </h2>
      <p className="section-blurb">
        Lorem ipsum dolor sit amet — a basketful of things I lovingly made. 🧺
      </p>
      <div className="projects-grid">
        {projects.map((p) => (
          <article key={p.title} className="project-card">
            <div className="project-emoji">{p.emoji}</div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-tagline">{p.tagline}</p>
            <p className="project-description">{p.description}</p>
            <a className="btn btn-small" href={p.link}>
              Visit the garden ✿
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
