import { useState } from 'react'
import { useCollection } from '../useCollection.js'
import Lightbox, { HangingFrame } from './Lightbox.jsx'
import { Bunny } from './Decor.jsx'
import { portalFromEvent } from '../portal.js'
import { ExitDoor, RoomWindow } from './Structures.jsx'

// Ang art gallery sa loob ng bahay — mga painting ng bunnies
// na nakasabit sa dingding.
export default function GalleryRoom({ onNavigate }) {
  const artworks = useCollection('bunnies')
  const [open, setOpen] = useState(null)

  return (
    <div className="room room-gallery">
      <div className="room-wall room-wall-gallery" />
      <div className="room-rail" />

      <h2 className="room-title reveal">
        <span className="script-line">welcome to</span>
        The Bunny Gallery
      </h2>

      <div className="room-frames">
        {artworks.map((art, i) => (
          <HangingFrame
            key={art.title}
            artwork={art}
            tilt={[-2.5, 1.5, -1, 2.5, -1.5, 1][i % 6]}
            delay={0.12 + i * 0.09}
            onOpen={() => setOpen(art)}
          />
        ))}
      </div>

      <div className="room-floor">
        <div className="room-rug" aria-hidden="true" />
        <Bunny size={72} className="sway room-resident" />
      </div>

      <ExitDoor
        onExit={(e) => onNavigate('outside', portalFromEvent(e, 'arch'))}
        className="room-exit"
      />
      <RoomWindow className="room-window" />

      <Lightbox artwork={open} onClose={() => setOpen(null)} />
    </div>
  )
}
