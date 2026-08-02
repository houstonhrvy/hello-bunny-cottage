import { useState } from 'react'
import { useCollection } from '../useCollection.js'
import Lightbox, { HangingFrame } from './Lightbox.jsx'
import Room3D from './Room3D.jsx'
import {
  Bunny,
  SleepyBunny,
  Butterfly,
  Strawberry,
  Rose,
  PicketFence,
  SunFace,
  Cloud,
  FlowerBush,
  Daisy,
  Birdie,
} from './Decor.jsx'
import { ExitDoor, RoseTree } from './Structures.jsx'
import Hallway from './Hallway.jsx'

const noop = () => {}

// Dalawang mukhang naka-krus (90°) = may tunay na katawan ang puno/
// bush mula sa kahit anong anggulo, hindi flat na cardboard cutout.
function Volumetric({ as: Comp, className }) {
  return (
    <div className={`${className} prop-3d`}>
      <span className="prop-face"><Comp /></span>
      <span className="prop-face prop-face-cross"><Comp /></span>
    </div>
  )
}

// Ang hardin sa likod ng bahay — bukas na 3D na espasyo ngayon:
// langit sa itaas, damuhan sa ibaba, at ang bakod na may nakasabit
// na mga painting bilang "likod na pader" ng malinis na bahagi ng
// hardin. Umiikot pa rin ang tingin sabay sa mouse.
export default function BunnyGarden({ onNavigate, peek = false }) {
  const artworks = useCollection('garden')
  const [open, setOpen] = useState(null)
  const [exiting, setExiting] = useState(false)

  const exit = () => {
    if (peek || exiting) return
    setExiting(true)
    setTimeout(() => onNavigate('hallway'), 950)
  }

  const tilts = [-2, 1.5, -1, 2, -1.5, 1]

  return (
    <div className="room room3d-garden">
      <Room3D maxYaw={18} maxPitch={7}>
        {/* damuhan na sahig — may daanang bato papunta sa pintuan */}
        <div className="room3d-plane room3d-floor room3d-floor-grass">
          <div className="garden3d-path" aria-hidden="true">
            <span className="garden3d-stone garden3d-stone-1" />
            <span className="garden3d-stone garden3d-stone-2" />
            <span className="garden3d-stone garden3d-stone-3" />
            <span className="garden3d-stone garden3d-stone-4" />
            <span className="garden3d-stone garden3d-stone-5" />
          </div>
          <SleepyBunny size={72} className="room3d-ground-prop room3d-ground-1" />
          <Bunny size={56} className="hop hop-late room3d-ground-prop room3d-ground-2" />
          <Bunny size={44} className="hop hop-later room3d-ground-prop room3d-ground-3" />
          <Strawberry size={34} className="room3d-ground-prop room3d-ground-4" />
          <Daisy className="room3d-ground-prop room3d-ground-5" />
          <Daisy className="room3d-ground-prop room3d-ground-6" />
          <Bunny size={38} className="hop room3d-ground-prop room3d-ground-7" />
          <Daisy className="room3d-ground-prop room3d-ground-8" />
          <Rose size={22} className="room3d-ground-prop room3d-ground-9" />
        </div>

        {/* langit na kisame — mas maraming ulap at ibong lumilipad */}
        <div className="room3d-plane room3d-ceiling room3d-ceiling-sky">
          <SunFace className="garden3d-sun" />
          <Cloud className="garden3d-cloud garden3d-cloud-1" />
          <Cloud className="garden3d-cloud garden3d-cloud-2" />
          <Cloud className="garden3d-cloud garden3d-cloud-3" />
          <Birdie className="garden3d-bird garden3d-bird-1" />
          <Birdie className="garden3d-bird garden3d-bird-2" />
        </div>

        {/* bakod sa likod — may nakasabit na mga painting at
            malalayong burol sa itaas ng bakod para lumalim */}
        <div className="room3d-plane room3d-wall room3d-wall-back room3d-wall-fence">
          <div className="garden3d-horizon" aria-hidden="true" />
          <PicketFence className="garden3d-fence" />
          <div className="room3d-back-frames garden3d-frames">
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
          <Volumetric as={RoseTree} className="garden3d-tree garden3d-tree-back-l" />
          <Volumetric as={RoseTree} className="garden3d-tree garden3d-tree-back-r" />
        </div>

        {/* kaliwang bahagi — puno, bush, at pinto pabalik (malapit
            na sa camera ngayon para hindi na natatabunan ng
            damuhan sa unahan) */}
        <div className="room3d-plane room3d-wall room3d-wall-left room3d-wall-sky">
          <div className="garden3d-horizon garden3d-horizon-side" aria-hidden="true" />
          <Volumetric as={FlowerBush} className="garden3d-bush garden3d-bush-left" />
          <Volumetric as={FlowerBush} className="garden3d-bush garden3d-bush-left-far" />
          <ExitDoor
            label="to the hall"
            open={exiting}
            preview={peek ? null : <Hallway preview onNavigate={noop} />}
            onExit={exit}
            className="room3d-exit room3d-exit-left room3d-exit-garden"
          />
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

        {/* kanang bahagi — puno, butterfly, at natitirang painting */}
        <div className="room3d-plane room3d-wall room3d-wall-right room3d-wall-sky">
          <div className="garden3d-horizon garden3d-horizon-side" aria-hidden="true" />
          <Volumetric as={FlowerBush} className="garden3d-bush garden3d-bush-right" />
          <Volumetric as={FlowerBush} className="garden3d-bush garden3d-bush-right-far" />
          <Butterfly size={30} className="flutter garden3d-butterfly" />
          <Butterfly size={22} className="flutter flutter-late garden3d-butterfly-2" />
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
      </Room3D>

      {/* flat overlay — hindi kasama sa pag-ikot ng 3D camera,
          dahil bukas/walang tunay na "likod na pader" ang hardin */}
      <div className="garden3d-sky-glow" aria-hidden="true" />
      <h2 className="room3d-title room3d-title-garden reveal">
        <span className="script-line">wander into</span>
        The Sculpture Garden
      </h2>
      <Rose size={26} className="garden3d-rose garden3d-rose-1" />
      <Rose size={20} className="garden3d-rose garden3d-rose-2" />

      {!peek && <Lightbox artwork={open} onClose={() => setOpen(null)} />}
    </div>
  )
}
