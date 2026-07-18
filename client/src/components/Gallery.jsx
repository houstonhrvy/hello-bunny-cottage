import { useState } from 'react'
import { useCollection } from '../useCollection.js'
import { scenes } from './Scenes.jsx'
import { Rose, RoseVine } from './Decor.jsx'

// Isang "room" ng cottage: dingding na puno ng framed artworks.
// Kapag kinlik ang isang frame, lumalapit ang tingin (lightbox zoom).
export default function Gallery({ room, scriptLine, title, blurb }) {
  const artworks = useCollection(room)
  const [openIndex, setOpenIndex] = useState(-1)
  const open = openIndex >= 0 ? artworks[openIndex] : null

  return (
    <section className="section">
      <p className="script-line reveal">{scriptLine}</p>
      <h2 className="section-title reveal reveal-1">{title}</h2>
      <RoseVine className="divider reveal reveal-1" />
      <p className="gallery-blurb reveal reveal-2">{blurb}</p>

      <div className="gallery-wall">
        {artworks.map((art, i) => {
          const Scene = scenes[art.scene]
          return (
            <button
              key={art.title}
              type="button"
              className={`art-frame reveal reveal-${Math.min(i + 2, 5)}`}
              onClick={() => setOpenIndex(i)}
            >
              <span className="art-frame-inner">{Scene ? <Scene /> : null}</span>
              <Rose size={20} className="art-corner art-corner-tl" />
              <Rose size={20} className="art-corner art-corner-tr" />
              <span className="art-plaque">
                <span className="art-title">{art.title}</span>
                <span className="script-caption art-hint">look closer</span>
              </span>
            </button>
          )
        })}
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title}>
          <div className="lightbox-backdrop" onClick={() => setOpenIndex(-1)} />
          <div className="lightbox-card">
            <div className="lightbox-scene">
              {scenes[open.scene] ? scenes[open.scene]() : null}
            </div>
            <h3 className="lightbox-title">{open.title}</h3>
            <p className="lightbox-caption">{open.caption}</p>
            <button type="button" className="btn" onClick={() => setOpenIndex(-1)}>
              Back to the room
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
