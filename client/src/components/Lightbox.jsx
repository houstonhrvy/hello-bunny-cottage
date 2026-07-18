import { scenes } from './Scenes.jsx'

// "Look closer" — lumalapit ang tingin sa isang painting.
export default function Lightbox({ artwork, onClose }) {
  if (!artwork) return null
  const Scene = scenes[artwork.scene]
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={artwork.title}>
      <div className="lightbox-backdrop" onClick={onClose} />
      <div className="lightbox-card">
        <div className="lightbox-scene">{Scene ? <Scene /> : null}</div>
        <h3 className="lightbox-title">{artwork.title}</h3>
        <p className="lightbox-caption">{artwork.caption}</p>
        <button type="button" className="btn" onClick={onClose}>
          Step back
        </button>
      </div>
    </div>
  )
}

// Frame na nakasabit sa dingding gamit ang string at pako.
export function HangingFrame({ artwork, onOpen, tilt = 0, delay = 0 }) {
  const Scene = scenes[artwork.scene]
  return (
    <button
      type="button"
      className="hanging-frame reveal"
      style={{ '--tilt': `${tilt}deg`, animationDelay: `${delay}s` }}
      onClick={onOpen}
    >
      <span className="frame-nail" aria-hidden="true" />
      <span className="frame-string" aria-hidden="true" />
      <span className="hanging-frame-body">
        <span className="hanging-frame-art">{Scene ? <Scene /> : null}</span>
        <span className="hanging-frame-plaque">{artwork.title}</span>
      </span>
    </button>
  )
}
