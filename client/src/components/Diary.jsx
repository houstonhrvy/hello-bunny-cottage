import { useCollection } from '../useCollection.js'
import { RoseVine } from './Decor.jsx'

export default function Diary() {
  const posts = useCollection('posts')

  return (
    <section className="section">
      <p className="script-line reveal">little notes from around the meadow</p>
      <h2 className="section-title reveal reveal-1">The Cottage Diary</h2>
      <RoseVine className="divider reveal reveal-1" />

      <ul className="diary-list">
        {posts.map((post, i) => (
          <li
            key={`${post.title}-${i}`}
            className={`diary-item reveal reveal-${Math.min(i + 2, 5)}`}
          >
            <span className="diary-platform">{post.platform}</span>
            <a className="diary-title" href={post.link}>
              {post.title}
            </a>
            <span className="diary-arrow" aria-hidden="true">
              ❧
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
