import { useState } from 'react'
import { Bunny, Kitty, Butterfly, Sparkle } from './Decor.jsx'
import { portalFromEvent } from '../portal.js'
import {
  RoofTrim,
  HangingSign,
  FrontDoor,
  FrontWindow,
  GardenArchway,
  Mailbox,
  RoseTree,
} from './Structures.jsx'

// Ang buong screen ay ang harapan ng cottage. I-click ang pinto
// (bubukas muna ang mga panel bago tayo tumuloy), ang bintana,
// ang archway, o ang mailbox.
export default function Outside({ onNavigate, onOpenLetter }) {
  const [doorOpen, setDoorOpen] = useState(false)

  const enterDoor = (e) => {
    if (doorOpen) return
    setDoorOpen(true)
    // kunin agad ang pwesto ng butas habang buhay pa ang event
    const portal = portalFromEvent(e, 'arch')
    // hayaang bumukas muna ang pinto bago tayo tumuloy papasok
    setTimeout(() => onNavigate('bunnies', portal), 420)
  }

  return (
    <div className="outside">
      <div className="outside-wall" />
      <RoofTrim className="outside-roof" />
      <HangingSign className="outside-sign swing" />

      <FrontDoor open={doorOpen} onEnter={enterDoor} className="outside-door" />
      <FrontWindow
        onPeek={(e) => onNavigate('kitties', portalFromEvent(e, 'rect'))}
        className="outside-window"
      />
      <GardenArchway
        onEnter={(e) => onNavigate('garden', portalFromEvent(e, 'arch'))}
        className="outside-arch"
      />
      <Mailbox onOpen={onOpenLetter} className="outside-mailbox" />
      <RoseTree className="outside-tree" />

      <Sparkle size={18} className="twinkle outside-spark outside-spark-1" />
      <Sparkle size={13} className="twinkle outside-spark outside-spark-2" />
      <Butterfly size={34} className="flutter outside-butterfly" />

      <div className="outside-ground">
        <div className="outside-path" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="path-stone" />
          ))}
        </div>
        <Kitty size={92} className="sway outside-kitty" />
        <Bunny size={74} className="hop outside-bunny outside-bunny-1" />
        <Bunny size={56} className="hop hop-late outside-bunny outside-bunny-2" />
        <Bunny size={48} className="hop hop-later outside-bunny outside-bunny-3" />
      </div>
    </div>
  )
}
