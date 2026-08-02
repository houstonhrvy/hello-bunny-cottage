import { useState } from 'react'
import { useCollection } from '../useCollection.js'
import Lightbox, { HangingFrame } from './Lightbox.jsx'
import Room3D from './Room3D.jsx'
import {
  Bunny,
  RoseVine,
  PottedPlant,
  WallSconce,
  CornerVine,
  HangingVine,
  SideTable,
  RoseVase,
  Basket,
} from './Decor.jsx'
import { ExitDoor, RoomWindow } from './Structures.jsx'
import Hallway from './Hallway.jsx'

const noop = () => {}

// Ang art gallery sa loob ng bahay — tunay na 3D na kwarto ngayon:
// may sahig, kisame, at tatlong pader (likod, kaliwa, kanan) na
// umiikot sabay sa mouse, kapareho ng pasilyo.
export default function GalleryRoom({ onNavigate, peek = false }) {
  const artworks = useCollection('bunnies')
  const [open, setOpen] = useState(null)
  const [exiting, setExiting] = useState(false)

  const exit = () => {
    if (peek || exiting) return
    setExiting(true)
    setTimeout(() => onNavigate('hallway'), 950)
  }

  const tilts = [-2.5, 1.5, -1, 2.5, -1.5, 1]

  return (
    <div className="room room3d-gallery">
      <Room3D>
        {/* sahig at kisame */}
        <div className="room3d-plane room3d-floor room3d-floor-wood">
          <div className="room3d-rug" aria-hidden="true" />
          <Basket className="room3d-basket" />
        </div>
        <div className="room3d-plane room3d-ceiling room3d-ceiling-plain" />

        {/* likod na pader — pangunahing display ng mga painting */}
        <div className="room3d-plane room3d-wall room3d-wall-back room3d-wallpaper-gallery">
          <div className="room3d-baseboard" />
          <RoseVine className="room3d-garland" />
          <CornerVine className="room3d-corner-vine room3d-corner-vine-l" />
          <CornerVine className="room3d-corner-vine room3d-corner-vine-r" />
          <h2 className="room3d-title reveal">
            <span className="script-line">welcome to</span>
            The Bunny Gallery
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
        </div>

        {/* kaliwang pader — pinto pabalik sa pasilyo */}
        <div className="room3d-plane room3d-wall room3d-wall-left room3d-wallpaper-gallery">
          <div className="room3d-baseboard" />
          <HangingVine className="room3d-hanging-vine room3d-hanging-vine-l" />
          <ExitDoor
            label="to the hall"
            open={exiting}
            preview={peek ? null : <Hallway preview onNavigate={noop} />}
            onExit={exit}
            className="room3d-exit room3d-exit-left"
          />
          <div className="room3d-plant room3d-plant-left-near prop-3d">
            <span className="prop-face"><PottedPlant /></span>
            <span className="prop-face prop-face-cross"><PottedPlant /></span>
          </div>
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

        {/* kanang pader — bintana at natitirang painting */}
        <div className="room3d-plane room3d-wall room3d-wall-right room3d-wallpaper-gallery">
          <div className="room3d-baseboard" />
          <HangingVine className="room3d-hanging-vine room3d-hanging-vine-r" />
          <RoomWindow className="room3d-window room3d-window-right" />
          <div className="room3d-plant room3d-plant-right-far prop-3d">
            <span className="prop-face"><PottedPlant /></span>
            <span className="prop-face prop-face-cross"><PottedPlant /></span>
          </div>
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

        {/* nakatirang bunny sa sahig */}
        <div className="room3d-resident-spot">
          <Bunny size={90} className="sway" />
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
