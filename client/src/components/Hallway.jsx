import { useEffect, useRef, useState } from 'react'
import { Rose, Bow, RoseVine } from './Decor.jsx'
import { ExitDoor, RoomWindow } from './Structures.jsx'

// Ang pasilyo sa loob ng bahay — tunay na 3D corridor sa CSS
// perspective. Mouse ang panlingon, scroll wheel ang panlakad
// pasulong at paatras, at kapag kinlik ang pinto ay lumalakad
// ang camera papunta mismo rito.

const WALK_TARGETS = {
  bunnies: 'translate3d(min(28vw, 300px), 0, 780px) rotateY(56deg)',
  kitties: 'translate3d(max(-28vw, -300px), 0, 780px) rotateY(-56deg)',
  garden: 'translateZ(1180px)',
  outside: 'translateZ(-360px)',
}

const MAX_DEPTH = 1080

export default function Hallway({ onNavigate, preview = false }) {
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [depth, setDepth] = useState(0)
  const [entered, setEntered] = useState(preview)
  const [walk, setWalk] = useState(null)
  const raf = useRef(0)
  const depthRef = useRef(0)
  const busy = useRef(false)

  // pagpasok: nagsisimula ang camera sa may pintuan at
  // naglalakad papasok sa pasilyo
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

  // scroll pasulong / paatras sa pasilyo; kapag umatras pa
  // sa may pasukan, lalabas ka ng bahay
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

  const walkTo = (page) => {
    if (preview || busy.current) return
    busy.current = true
    setWalk(WALK_TARGETS[page])
    setTimeout(() => onNavigate(page), 920)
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
          {/* sahig */}
          <div className="hall-plane hall-floor">
            <div className="hall-runner" />
          </div>

          {/* kisame */}
          <div className="hall-plane hall-ceiling" />

          {/* kaliwang pader — papunta sa Bunny Gallery */}
          <div className="hall-plane hall-wall hall-wall-left">
            <RoseVine className="hall-garland" />
            <div className="hall-art hall-art-1">
              <Rose size={44} />
            </div>
            <ExitDoor
              label="bunny gallery"
              onExit={() => walkTo('bunnies')}
              className="hall-door"
            />
            <div className="hall-art hall-art-2">
              <Bow size={48} />
            </div>
          </div>

          {/* kanang pader — papunta sa Kitty Parlor */}
          <div className="hall-plane hall-wall hall-wall-right">
            <RoseVine className="hall-garland" />
            <div className="hall-art hall-art-1">
              <Bow size={48} />
            </div>
            <ExitDoor
              label="kitty parlor"
              onExit={() => walkTo('kitties')}
              className="hall-door"
            />
            <div className="hall-art hall-art-2">
              <Rose size={44} />
            </div>
          </div>

          {/* dulo ng pasilyo — pinto papunta sa hardin */}
          <div className="hall-plane hall-end">
            <RoomWindow className="hall-end-window" />
            <ExitDoor
              label="the garden"
              onExit={() => walkTo('garden')}
              className="hall-door hall-door-end"
            />
            <RoomWindow className="hall-end-window" />
          </div>
        </div>
      </div>

      {!preview && (
        <button type="button" className="hall-back" onClick={() => walkTo('outside')}>
          <span className="script-line hall-back-script">turn around</span>
          <span className="hall-back-label">Step Back Outside</span>
        </button>
      )}
    </div>
  )
}
