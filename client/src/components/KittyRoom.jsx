import { useState } from 'react'
import { useCollection } from '../useCollection.js'
import Lightbox, { HangingFrame } from './Lightbox.jsx'
import { Kitty, Teacup, Cupcake, YarnBall, Bow } from './Decor.jsx'
import { portalFromEvent } from '../portal.js'
import { ExitDoor, RoomWindow } from './Structures.jsx'

// Ang kwarto ni Miss Kitty — pink na pink, puno ng bows
// at ng kanyang maraming portraits.
export default function KittyRoom({ onNavigate }) {
  const artworks = useCollection('kitties')
  const [open, setOpen] = useState(null)

  return (
    <div className="room room-kitty">
      <div className="room-wall room-wall-kitty" />
      <div className="room-rail" />

      <h2 className="room-title reveal">
        <span className="script-line">you found</span>
        The Kitty Parlor
      </h2>

      <div className="room-frames">
        {artworks.map((art, i) => (
          <HangingFrame
            key={art.title}
            artwork={art}
            tilt={[2, -1.5, 1, -2.5, 1.5, -1][i % 6]}
            delay={0.12 + i * 0.09}
            onOpen={() => setOpen(art)}
          />
        ))}
      </div>

      <div className="room-floor room-floor-kitty">
        <div className="kitty-shelf reveal reveal-3" aria-hidden="true">
          <Teacup size={34} />
          <Cupcake size={34} />
          <YarnBall size={32} />
          <Bow size={38} />
        </div>
        <div className="kitty-cushion" aria-hidden="true" />
        <Kitty size={110} className="sway room-resident room-resident-kitty" />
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
