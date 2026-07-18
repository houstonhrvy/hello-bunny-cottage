import { useEffect, useRef, useState } from 'react'
import { RoseVine, PottedPlant, RoseVase, HallLamp, SideTable, Chandelier } from './Decor.jsx'
import { scenes } from './Scenes.jsx'
import { ExitDoor, RoomWindow } from './Structures.jsx'
import GalleryRoom from './GalleryRoom.jsx'
import KittyRoom from './KittyRoom.jsx'
import BunnyGarden from './BunnyGarden.jsx'

// Ang pasilyo sa loob ng bahay — tunay na 3D corridor sa CSS
// perspective. Kapag kinlik ang isang pinto: (1) humaharap muna
// ang camera nang tuwid sa mismong pintong iyon, (2) bumubukas
// ang panel sa bisagra at agad na nakikita ang kwartong laging
// naka-render sa likod nito, (3) hahakbang ang camera papasok
// sa pintuan bago tuluyang lumipat.

// Pwesto ng camera kapag nakaharap na sa bawat pinto:
const FACE_TARGETS = {
  bunnies: 'rotateY(-90deg) translate3d(calc(var(--hallw) / 2 - 300px), -80px, 695px)',
  kitties: 'rotateY(90deg) translate3d(calc(300px - var(--hallw) / 2), -80px, 695px)',
  garden: 'translate3d(0, -60px, 950px)',
  outside: 'translateZ(-360px)',
}

// Pwesto ng camera habang humahakbang papasok sa pintuan:
const THROUGH_TARGETS = {
  bunnies: 'rotateY(-90deg) translate3d(calc(var(--hallw) / 2 - 60px), -80px, 695px)',
  kitties: 'rotateY(90deg) translate3d(calc(60px - var(--hallw) / 2), -80px, 695px)',
  garden: 'translate3d(0, -60px, 1320px)',
}

const MAX_DEPTH = 1080
const noop = () => {}

const BunnyBerry = scenes['bunny-strawberry']
const BunnyBalloon = scenes['bunny-balloon']
const BunnyBasket = scenes['bunny-basket']
const KittyPortrait = scenes['kitty-portrait']
const KittyCupcake = scenes['kitty-cupcake']
const KittyTea = scenes['kitty-teatime']

export default function Hallway({ onNavigate, preview = false }) {
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [depth, setDepth] = useState(0)
  const [entered, setEntered] = useState(preview)
  const [walk, setWalk] = useState(null)
  const [openDoor, setOpenDoor] = useState(null)
  const raf = useRef(0)
  const depthRef = useRef(0)
  const busy = useRef(false)

  useEffect(() => {
    if (preview) return
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setEntered(true))
    )
    return () => cancelAnimationFrame(id)
  }, [preview])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const onMove = (e) => {
    if (preview || walk || busy.current) return
    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => setLook({ x: nx, y: ny }))
  }

  // (1) harap sa pinto → (2) buksan ang panel, kita agad ang kwarto
  // → (3) hakbang papasok → (4) lipat
  const walkTo = (page) => {
    if (preview || busy.current) return
    busy.current = true
    setWalk(FACE_TARGETS[page])
    if (page === 'outside') {
      setTimeout(() => onNavigate(page), 920)
      return
    }
    setTimeout(() => setOpenDoor(page), 1000)
    setTimeout(() => setWalk(THROUGH_TARGETS[page]), 1900)
    setTimeout(() => onNavigate(page), 2450)
  }

  const onWheel = (e) => {
    if (preview || walk || busy.current) return
    const next = depthRef.current + e.deltaY * 0.85
    if (next < -170) {
      walkTo('outside')
      return
    }
    const clamped = Math.min(MAX_DEPTH, Math.max(-160, next))
    depthRef.current = clamped
    setDepth(clamped)
  }

  const camera = preview
    ? 'translateZ(-30px)'
    : walk
      ? walk
      : entered
        ? `translateZ(${depth.toFixed(1)}px) rotateY(${(look.x * 14).toFixed(2)}deg) rotateX(${(-look.y * 8).toFixed(2)}deg)`
        : 'translateZ(-300px)'

  const slow = !preview && (walk || !entered)

  return (
    <div className={`hallway ${preview ? 'hallway-preview' : ''}`} onMouseMove={onMove} onWheel={onWheel}>
      <div className="hall-viewport">
        <div className={`hall-camera ${slow ? 'hall-camera-slow' : ''}`} style={{ transform: camera }}>
          {/* sahig na may mga tumamang liwanag ng lampara */}
          <div className="hall-plane hall-floor">
            <div className="hall-runner" />
          </div>

          {/* kisame */}
          <div className="hall-plane hall-ceiling" />

          {/* kaliwang pader — papunta sa Bunny Gallery */}
          <div className="hall-plane hall-wall hall-wall-left">
            <RoseVine className="hall-garland" />
            <div className="hall-art hall-art-lg hall-art-a">
              <BunnyBerry />
            </div>
            <ExitDoor
              label="bunny gallery"
              open={openDoor === 'bunnies'}
              preview={preview ? null : <GalleryRoom peek onNavigate={noop} />}
              onExit={() => walkTo('bunnies')}
              className="hall-door"
            />
            <div className="hall-art hall-art-sm hall-art-b">
              <BunnyBalloon />
            </div>
            <div className="hall-art hall-art-md hall-art-c">
              <BunnyBasket />
            </div>
          </div>

          {/* kanang pader — papunta sa Kitty Parlor */}
          <div className="hall-plane hall-wall hall-wall-right">
            <RoseVine className="hall-garland" />
            <div className="hall-art hall-art-lg hall-art-a">
              <KittyPortrait />
            </div>
            <ExitDoor
              label="kitty parlor"
              open={openDoor === 'kitties'}
              preview={preview ? null : <KittyRoom peek onNavigate={noop} />}
              onExit={() => walkTo('kitties')}
              className="hall-door"
            />
            <div className="hall-art hall-art-sm hall-art-b">
              <KittyCupcake />
            </div>
            <div className="hall-art hall-art-md hall-art-c">
              <KittyTea />
            </div>
          </div>

          {/* dulo ng pasilyo — pinto papunta sa hardin */}
          <div className="hall-plane hall-end">
            <RoomWindow className="hall-end-window hall-end-window-l" />
            <RoomWindow className="hall-end-window hall-end-window-r" />
            <RoseVine className="hall-end-garland" />
            <ExitDoor
              label="the garden"
              open={openDoor === 'garden'}
              preview={preview ? null : <BunnyGarden peek onNavigate={noop} />}
              onExit={() => walkTo('garden')}
              className="hall-door hall-door-end"
            />
          </div>

          {/* Mga bagay na NAKATAYO sa pasilyo. Ang mga halaman ay may
              dalawang mukha na naka-krus (90°) para may tunay na
              katawan sila habang dinadaanan. */}
          <div className="hall-prop hall-prop-plant-left prop-3d">
            <span className="prop-face"><PottedPlant className="prop-img" /></span>
            <span className="prop-face prop-face-cross"><PottedPlant className="prop-img" /></span>
            <span className="prop-shadow" />
          </div>
          <div className="hall-prop hall-prop-table-right">
            <RoseVase className="prop-vase" />
            <SideTable className="prop-table" />
            <span className="prop-shadow" />
          </div>
          <div className="hall-prop hall-prop-table-left">
            <RoseVase className="prop-vase" />
            <SideTable className="prop-table" />
            <span className="prop-shadow" />
          </div>
          <div className="hall-prop hall-prop-plant-right prop-3d">
            <span className="prop-face"><PottedPlant className="prop-img" /></span>
            <span className="prop-face prop-face-cross"><PottedPlant className="prop-img" /></span>
            <span className="prop-shadow" />
          </div>
          <div className="hall-prop hall-prop-plant-end-l prop-3d">
            <span className="prop-face"><PottedPlant className="prop-img" /></span>
            <span className="prop-face prop-face-cross"><PottedPlant className="prop-img" /></span>
            <span className="prop-shadow" />
          </div>
          <div className="hall-prop hall-prop-plant-end-r prop-3d">
            <span className="prop-face"><PottedPlant className="prop-img" /></span>
            <span className="prop-face prop-face-cross"><PottedPlant className="prop-img" /></span>
            <span className="prop-shadow" />
          </div>

          {/* chandelier sa gitna — dalawang mukhang naka-krus din
              para 3D mula sa kahit anong anggulo */}
          <div className="hall-chandelier prop-3d">
            <span className="chan-face"><Chandelier /></span>
            <span className="chan-face chan-face-cross"><Chandelier /></span>
          </div>

          {/* mga munting lampara sa unahan at dulo */}
          <div className="hall-lamp hall-lamp-1">
            <HallLamp />
          </div>
          <div className="hall-lamp hall-lamp-2">
            <HallLamp />
          </div>
        </div>
      </div>

      {/* banayad na vignette para sa lalim */}
      <div className="hall-vignette" aria-hidden="true" />

      {!preview && (
        <button type="button" className="hall-back" onClick={() => walkTo('outside')}>
          <span className="script-line hall-back-script">turn around</span>
          <span className="hall-back-label">Step Back Outside</span>
        </button>
      )}
    </div>
  )
}
