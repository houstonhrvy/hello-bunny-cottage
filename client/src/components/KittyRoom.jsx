import { useState } from 'react'
import { useCollection } from '../useCollection.js'
import Lightbox, { HangingFrame } from './Lightbox.jsx'
import Room3D from './Room3D.jsx'
import {
  Kitty,
  Teacup,
  Cupcake,
  YarnBall,
  Bow,
  RoseVine,
  WallSconce,
  CornerVine,
  HangingVine,
  SideTable,
  RoseVase,
  FlowerCrown,
} from './Decor.jsx'
import { ExitDoor, RoomWindow } from './Structures.jsx'
import Hallway from './Hallway.jsx'

const noop = () => {}

// Ang kwarto ni Miss Kitty — tunay na 3D na kwarto, pink na pink,
// puno ng bows at ng kanyang maraming portraits.
export default function KittyRoom({ onNavigate, peek = false }) {
  const artworks = useCollection('kitties')
  const [open, setOpen] = useState(null)
  const [exiting, setExiting] = useState(false)

  const exit = () => {
    if (peek || exiting) return
    setExiting(true)
    setTimeout(() => onNavigate('hallway'), 950)
  }

  const tilts = [2, -1.5, 1, -2.5, 1.5, -1]

  return (
    <div className="room room3d-kitty">
      <Room3D>
        <div className="room3d-plane room3d-floor room3d-floor-wood">
          <div className="room3d-rug" aria-hidden="true" />
          <div className="kitty-cushion" aria-hidden="true" />
        </div>
        <div className="room3d-plane room3d-ceiling room3d-ceiling-plain" />

        <div className="room3d-plane room3d-wall room3d-wall-back room3d-wallpaper-kitty">
          <div className="room3d-baseboard" />
          <RoseVine className="room3d-garland" />
          <CornerVine className="room3d-corner-vine room3d-corner-vine-l" />
          <CornerVine className="room3d-corner-vine room3d-corner-vine-r" />
          <h2 className="room3d-title reveal">
            <span className="script-line">you found</span>
            The Kitty Salon
          </h2>
          <div className="room3d-back-frames">
            {artworks.slice(0, 4).map((art, i) => (
              <div key={art.title} className={`room3d-frame-spot room3d-frame-spot-${i}`}>
                <HangingFrame
                  artwork={art}
                  tilt={tilts[i % tilts.length]}
                  delay={0.1 + i * 0.09}
                  onOpen={() => setOpen(art)}
                />
              </div>
            ))}
          </div>
          <WallSconce className="room3d-sconce room3d-sconce-back-l" />
          <WallSconce className="room3d-sconce room3d-sconce-back-r" />
          <div className="kitty-shelf reveal reveal-3" aria-hidden="true">
            <Teacup size={30} />
            <Cupcake size={30} />
            <Bow size={32} />
          </div>
        </div>

        <div className="room3d-plane room3d-wall room3d-wall-left room3d-wallpaper-kitty">
          <div className="room3d-baseboard" />
          <HangingVine className="room3d-hanging-vine room3d-hanging-vine-l" />
          <ExitDoor
            label="to the hall"
            open={exiting}
            preview={peek ? null : <Hallway preview onNavigate={noop} />}
            onExit={exit}
            className="room3d-exit room3d-exit-left"
          />
          <YarnBall className="room3d-yarn room3d-yarn-1" />
          {artworks[4] && (
            <div className="room3d-frame-spot room3d-frame-spot-left">
              <HangingFrame
                artwork={artworks[4]}
                tilt={tilts[4]}
                delay={0.5}
                onOpen={() => setOpen(artworks[4])}
              />
            </div>
          )}
        </div>

        <div className="room3d-plane room3d-wall room3d-wall-right room3d-wallpaper-kitty">
          <div className="room3d-baseboard" />
          <HangingVine className="room3d-hanging-vine room3d-hanging-vine-r" />
          <RoomWindow className="room3d-window room3d-window-right" />
          <YarnBall className="room3d-yarn room3d-yarn-2" />
          <FlowerCrown className="room3d-flower-crown" />
          {artworks[5] && (
            <div className="room3d-frame-spot room3d-frame-spot-right">
              <HangingFrame
                artwork={artworks[5]}
                tilt={tilts[5]}
                delay={0.6}
                onOpen={() => setOpen(artworks[5])}
              />
            </div>
          )}
        </div>

        <div className="room3d-resident-spot room3d-resident-kitty">
          <Kitty size={110} className="sway" />
        </div>

        {/* karagdagang dekorasyon — side table */}
        <div className="room3d-side-table">
          <RoseVase className="room3d-side-vase" />
          <SideTable className="room3d-side-table-img" />
        </div>
      </Room3D>

      {!peek && <Lightbox artwork={open} onClose={() => setOpen(null)} />}
    </div>
  )
}
