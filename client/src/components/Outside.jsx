import { useState } from 'react'
import {
  Bunny,
  SleepyBunny,
  Kitty,
  Butterfly,
  Sparkle,
  Cloud,
  SunFace,
  Birdie,
  Balloon,
  Rose,
  Daisy,
  FlowerBush,
  PottedPlant,
  CornerVine,
  RoseVine,
  Basket,
  Rainbow,
  Mushroom,
  Heart,
  Bee,
  HappyCloud,
  Star,
  GrassTuft,
  HotAirBalloon,
  Ladybug,
  Tulip,
} from './Decor.jsx'
import Hallway from './Hallway.jsx'
import { MuseumFacade, FrontDoor, GreekUrn, NoticeStele } from './Structures.jsx'

// Ang harapan ng Le Petit Musée — Greek na templo ng sining na
// nakadamit ng cottagecore: isang malaking bahaghari na umaabot sa
// magkabilang gilid ng screen, masayang langit na puno ng ulap na may
// mukha, lobo, bituin, at puso; at isang malago at mabulaklak na
// damuhan sa ibaba. Iisa at engrande ang pasukan papasok sa bulwagan.
export default function Outside({ onNavigate, onOpenLetter }) {
  const [doorOpen, setDoorOpen] = useState(false)

  const enterDoor = () => {
    if (doorOpen) return
    setDoorOpen(true)
    setTimeout(() => onNavigate('hallway'), 950)
  }

  return (
    <div className="outside outside-greek">
      <div className="outside-sky" />

      {/* ── LANGIT ─────────────────────────────────── */}
      {/* buong-lapad na bahaghari sa likod ng lahat */}
      <div className="deco outside-rainbow"><Rainbow /></div>

      <SunFace className="outside-sun" />

      <Cloud className="outside-cloud outside-cloud-1" />
      <Cloud className="outside-cloud outside-cloud-2" />
      <Cloud className="outside-cloud outside-cloud-3" />
      <div className="deco outside-happycloud outside-happycloud-1 float-soft"><HappyCloud /></div>
      <div className="deco outside-happycloud outside-happycloud-2 float-soft"><HappyCloud /></div>

      <div className="deco outside-balloon outside-balloon-1 balloon-bob"><Balloon /></div>
      <div className="deco outside-balloon outside-balloon-2 balloon-bob"><Balloon /></div>
      <div className="deco outside-balloon outside-balloon-3 balloon-bob"><Balloon /></div>
      <div className="deco outside-balloon outside-balloon-4 balloon-bob"><Balloon /></div>

      <div className="outside-bird outside-bird-1" aria-hidden="true"><Birdie /></div>
      <div className="outside-bird outside-bird-2" aria-hidden="true"><Birdie /></div>
      <div className="outside-bird outside-bird-3" aria-hidden="true"><Birdie /></div>

      <Sparkle size={18} className="twinkle outside-spark outside-spark-1" />
      <Sparkle size={13} className="twinkle outside-spark outside-spark-2" />
      <Sparkle size={14} className="twinkle outside-spark outside-spark-3" />
      <Sparkle size={16} className="twinkle outside-spark outside-spark-4" />
      <Sparkle size={12} className="twinkle outside-spark outside-spark-5" />

      <div className="deco outside-star outside-star-1 twinkle"><Star /></div>
      <div className="deco outside-star outside-star-2 twinkle"><Star /></div>
      <div className="deco outside-star outside-star-3 twinkle"><Star /></div>

      <div className="deco outside-heart outside-heart-1 heart-drift"><Heart /></div>
      <div className="deco outside-heart outside-heart-2 heart-drift"><Heart /></div>
      <div className="deco outside-heart outside-heart-3 heart-drift"><Heart /></div>
      <div className="deco outside-heart outside-heart-4 heart-drift"><Heart /></div>
      <div className="deco outside-heart outside-heart-5 heart-drift"><Heart /></div>

      <Butterfly size={30} className="flutter outside-butterfly" />
      <Butterfly size={24} className="flutter flutter-late outside-butterfly-2" />
      <Butterfly size={22} className="flutter outside-butterfly-3" />

      {/* pampuno ng gitnang langit — lobo, ulap, ibon, kislap */}
      <div className="deco outside-hab balloon-bob"><HotAirBalloon /></div>
      <Cloud className="outside-cloud outside-cloud-6" />
      <div className="deco outside-happycloud outside-happycloud-3 float-soft"><HappyCloud /></div>
      <div className="outside-bird outside-bird-4" aria-hidden="true"><Birdie /></div>
      <div className="outside-bird outside-bird-5" aria-hidden="true"><Birdie /></div>
      <Sparkle size={13} className="twinkle outside-spark outside-spark-6" />
      <div className="deco outside-star outside-star-4 twinkle"><Star /></div>
      <div className="deco outside-heart outside-heart-6 heart-drift"><Heart /></div>

      {/* ── LUPA: malago at mabulaklak na damuhan ── */}
      <div className="outside-ground outside-meadow" aria-hidden="true" />

      {/* ── ang templo mismo — nasa gitna at malaki ── */}
      <div className="outside-house">
        <MuseumFacade className="house-body" />

        <div className="deco outside-facade-garland"><RoseVine /></div>
        <div className="deco outside-vine outside-vine-l"><CornerVine /></div>
        <div className="deco outside-vine outside-vine-r"><CornerVine /></div>

        <div className="deco outside-pot outside-pot-l"><PottedPlant /></div>
        <div className="deco outside-pot outside-pot-r"><PottedPlant /></div>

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
      </div>

      {/* eskultura + halaman sa damuhan */}
      <GreekUrn className="outside-urn outside-urn-l" />
      <GreekUrn className="outside-urn outside-urn-r" />

      <div className="deco outside-bush outside-bush-l"><FlowerBush /></div>
      <div className="deco outside-bush outside-bush-r"><FlowerBush /></div>

      {/* hanay ng damo sa buong harapan */}
      <div className="deco outside-tuft outside-tuft-1"><GrassTuft /></div>
      <div className="deco outside-tuft outside-tuft-2"><GrassTuft /></div>
      <div className="deco outside-tuft outside-tuft-3"><GrassTuft /></div>
      <div className="deco outside-tuft outside-tuft-4"><GrassTuft /></div>
      <div className="deco outside-tuft outside-tuft-5"><GrassTuft /></div>
      <div className="deco outside-tuft outside-tuft-6"><GrassTuft /></div>
      <div className="deco outside-tuft outside-tuft-7"><GrassTuft /></div>

      {/* mga kumpol ng bulaklak */}
      <div className="deco outside-flower outside-flower-1"><Rose /></div>
      <div className="deco outside-flower outside-flower-2"><Daisy /></div>
      <div className="deco outside-flower outside-flower-3"><Rose /></div>
      <div className="deco outside-flower outside-flower-4"><Daisy /></div>
      <div className="deco outside-flower outside-flower-5"><Rose /></div>
      <div className="deco outside-flower outside-flower-6"><Daisy /></div>

      <div className="deco outside-mushroom outside-mushroom-1"><Mushroom /></div>
      <div className="deco outside-mushroom outside-mushroom-2"><Mushroom /></div>
      <div className="deco outside-mushroom outside-mushroom-3"><Mushroom /></div>
      <div className="deco outside-mushroom outside-mushroom-4"><Mushroom /></div>

      {/* dagdag na tulip, bulaklak, ladybug, at kuneho sa damuhan */}
      <div className="deco outside-tulip outside-tulip-1"><Tulip /></div>
      <div className="deco outside-tulip outside-tulip-2"><Tulip /></div>
      <div className="deco outside-tulip outside-tulip-3"><Tulip /></div>
      <div className="deco outside-flower outside-flower-7"><Rose /></div>
      <div className="deco outside-ladybug"><Ladybug /></div>
      <div className="deco outside-hop-bunny" aria-hidden="true"><Bunny size={44} className="hop" /></div>

      <div className="deco outside-basket"><Basket /></div>

      <NoticeStele onOpen={onOpenLetter} className="outside-stele" />

      {/* mga hayop na bisita */}
      <button
        type="button"
        className="outside-catpeek"
        onClick={() => onNavigate('kitties')}
        aria-label="Follow the cat into the Kitty Salon"
      >
        <Kitty size={80} className="sway" />
      </button>

      <div className="outside-visitor-bunny" aria-hidden="true">
        <Bunny size={54} className="hop hop-late" />
      </div>
      <div className="deco outside-sleepy-bunny" aria-hidden="true">
        <SleepyBunny />
      </div>
      <div className="deco outside-ground-bird" aria-hidden="true">
        <Birdie />
      </div>
      <div className="deco outside-bee bee-buzz" aria-hidden="true">
        <Bee />
      </div>
    </div>
  )
}
