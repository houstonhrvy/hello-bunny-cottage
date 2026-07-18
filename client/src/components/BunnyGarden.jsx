import { useState } from 'react'
import { useCollection } from '../useCollection.js'
import Lightbox, { HangingFrame } from './Lightbox.jsx'
import { Bunny, SleepyBunny, Butterfly, Strawberry, Rose } from './Decor.jsx'
import { PicketFence } from './Decor.jsx'
import { ExitDoor, RoseTree } from './Structures.jsx'
import Hallway from './Hallway.jsx'

const noop = () => {}

// Ang hardin sa likod ng bahay — puno ng mga kuneho, rosas,
// at mga artwork na nakasabit sa bakod.
export default function BunnyGarden({ onNavigate, peek = false }) {
  const artworks = useCollection('garden')
  const [open, setOpen] = useState(null)
  const [exiting, setExiting] = useState(false)

  const exit = () => {
    if (peek || exiting) return
    setExiting(true)
    setTimeout(() => onNavigate('hallway'), 950)
  }

  return (
    <div className="room garden-room">
      <div className="garden-sky" />
      <div className="garden-sun" aria-hidden="true" />
      <div className="garden-meadow" />

      <h2 className="room-title room-title-garden reveal">
        <span className="script-line">hop along to</span>
        The Bunny Garden
      </h2>

      <RoseTree className="garden-tree garden-tree-left" />
      <RoseTree className="garden-tree garden-tree-right" />

      <div className="garden-fence-strip">
        <PicketFence className="garden-fence" />
        <div className="garden-fence-frames">
          {artworks.map((art, i) => (
            <HangingFrame
              key={art.title}
              artwork={art}
              tilt={[-2, 1.5, -1, 2, -1.5, 1][i % 6]}
              delay={0.12 + i * 0.09}
              onOpen={() => setOpen(art)}
            />
          ))}
        </div>
      </div>

      <div className="garden-field">
        <Bunny size={86} className="hop garden-bunny" />
        <Bunny size={62} className="hop hop-late garden-bunny" />
        <SleepyBunny size={72} className="garden-bunny" />
        <Bunny size={52} className="hop hop-later garden-bunny" />
        <Bunny size={70} className="hop garden-bunny" />
        <SleepyBunny size={56} className="garden-bunny" />
        <Bunny size={44} className="hop hop-late garden-bunny" />
      </div>

      <Butterfly size={38} className="flutter garden-butterfly-1" />
      <Butterfly size={26} className="flutter flutter-late garden-butterfly-2" />
      <Strawberry size={40} className="garden-berry" />
      <Rose size={30} className="garden-rose-1" />
      <Rose size={24} className="garden-rose-2" />

      <ExitDoor
        onExit={exit}
        label="to the hall"
        open={exiting}
        preview={peek ? null : <Hallway preview onNavigate={noop} />}
        className="room-exit"
      />

      {!peek && <Lightbox artwork={open} onClose={() => setOpen(null)} />}
    </div>
  )
}
