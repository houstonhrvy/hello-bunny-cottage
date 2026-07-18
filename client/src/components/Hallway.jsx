import { useEffect, useRef, useState } from 'react'
import { RoseVine, PottedPlant, RoseVase, HallLamp, SideTable, Chandelier } from './Decor.jsx'
import { scenes } from './Scenes.jsx'
import { ExitDoor, RoomWindow } from './Structures.jsx'

// Ang pasilyo sa loob ng bahay — tunay na 3D corridor sa CSS
// perspective. Ang mga halaman, mesa, at lampara ay nakatayo sa
// mismong espasyo (hindi nakadikit sa pader), may mga anino sa
// sahig at liwanag mula sa mga lampara.

const WALK_TARGETS = {
  bunnies: 'translate3d(min(32vw, 380px), 0, 780px) rotateY(56deg)',
  kitties: 'translate3d(max(-32vw, -380px), 0, 780px) rotateY(-56deg)',
  garden: 'translateZ(1180px)',
  outside: 'translateZ(-360px)',
}

const MAX_DEPTH = 1080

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

  const walkTo = (page) => {
    if (preview || busy.current) return
    busy.current = true
    setWalk(WALK_TARGETS[page])
    setTimeout(() => onNavigate(page), 920)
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
