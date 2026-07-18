import { useEffect, useRef, useState } from 'react'
import { Rose, Bow, RoseVine } from './Decor.jsx'
import { ExitDoor, RoomWindow } from './Structures.jsx'

// Ang pasilyo sa loob ng bahay — isang tunay na 3D corridor na
// ginawa sa CSS perspective. Gumagalaw ang tingin kasabay ng mouse,
// at kapag kinlik ang isang pinto, lumalakad ang camera papunta rito.

// Saan pupunta ang camera bago pumasok sa bawat pinto:
const WALK_TARGETS = {
  bunnies: 'translate3d(34vw, 0, 780px) rotateY(56deg)',
  kitties: 'translate3d(-34vw, 0, 780px) rotateY(-56deg)',
  garden: 'translateZ(1180px)',
  outside: 'translateZ(-340px)',
}

export default function Hallway({ onNavigate }) {
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [entered, setEntered] = useState(false)
  const [walk, setWalk] = useState(null)
  const raf = useRef(0)
  const busy = useRef(false)

  // pagpasok: nagsisimula ang camera sa may pintuan at
  // naglalakad papasok sa pasilyo
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setEntered(true))
    )
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const onMove = (e) => {
    if (walk || busy.current) return
    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => setLook({ x: nx, y: ny }))
  }

  const walkTo = (page) => {
    if (busy.current) return
    busy.current = true
    setWalk(WALK_TARGETS[page])
    setTimeout(() => onNavigate(page), 920)
  }

  const camera = walk
    ? walk
    : entered
      ? `translateZ(0px) rotateY(${(look.x * 14).toFixed(2)}deg) rotateX(${(-look.y * 8).toFixed(2)}deg)`
      : 'translateZ(-280px)'

  const slow = walk || !entered

  return (
    <div className="hallway" onMouseMove={onMove}>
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
            <RoomWindow className="hall-end-window hall-end-window-l" />
            <ExitDoor
              label="the garden"
              onExit={() => walkTo('garden')}
              className="hall-door hall-door-end"
            />
            <RoomWindow className="hall-end-window hall-end-window-r" />
          </div>
        </div>
      </div>

      <button type="button" className="hall-back" onClick={() => walkTo('outside')}>
        <span className="script-line hall-back-script">turn around</span>
        <span className="hall-back-label">Step Back Outside</span>
      </button>
    </div>
  )
}
