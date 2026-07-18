import { useCollection } from '../useCollection.js'
import { Strawberry } from './Decor.jsx'

const platformEmoji = {
  YouTube: '📺',
  Instagram: '📷',
  Pinterest: '📌',
  TikTok: '🎵',
  Blog: '📖',
}

export default function Cottage() {
  const posts = useCollection('posts')

  return (
    <section className="section" id="cottage">
      <h2 className="section-title">
        <Strawberry size={34} /> The Cottage Diary
      </h2>
      <p className="section-blurb">
        Little notes, posts, and features from around the meadow. 🌾
      </p>
      <ul className="diary-list">
        {posts.map((post, i) => (
          <li key={`${post.title}-${i}`} className="diary-item">
            <span className="diary-platform">
              {platformEmoji[post.platform] ?? '🌼'} {post.platform}
            </span>
            <a className="diary-title" href={post.link}>
              {post.title}
            </a>
            <span className="diary-arrow">⇢</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
