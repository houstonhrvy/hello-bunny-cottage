import { useState } from 'react'
import { Bunny, Kitty, Butterfly, Sparkle } from './Decor.jsx'
import Hallway from './Hallway.jsx'
import {
  RoofTrim,
  HangingSign,
  FrontDoor,
  FrontWindow,
  GardenArchway,
  Mailbox,
  RoseTree,
} from './Structures.jsx'

// Ang buong screen ay ang harapan ng cottage. Ang front door ay
// papasok sa hallway; ang bintana ay silip sa Kitty Parlor; ang
// archway ay diretso sa hardin.
export default function Outside({ onNavigate, onOpenLetter }) {
  const [doorOpen, setDoorOpen] = useState(false)

  const enterDoor = () => {
    if (doorOpen) return
    setDoorOpen(true)
    // bumubukas ang mga panel at agad nang makikita ang pasilyo sa
    // loob ng pintuan bago tayo humakbang papasok
    setTimeout(() => onNavigate('hallway'), 950)
  }

  return (
    <div className="outside">
      <div className="outside-wall" />
      <RoofTrim className="outside-roof" />
      <HangingSign className="outside-sign swing" />

      <div className="outside-door-wrap">
        {doorOpen && (
          <div className="door-preview" aria-hidden="true">
            <div className="door-preview-inner">
              <Hallway preview onNavigate={() => {}} />
            </div>
          </div>
        )}
        <FrontDoor open={doorOpen} onEnter={enterDoor} className="outside-door" />
      </div>
      <FrontWindow onPeek={() => onNavigate('kitties')} className="outside-window" />
      <GardenArchway onEnter={() => onNavigate('garden')} className="outside-arch" />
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
