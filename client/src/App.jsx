import { useCallback, useRef, useState } from 'react'
import Outside from './components/Outside.jsx'
import GalleryRoom from './components/GalleryRoom.jsx'
import KittyRoom from './components/KittyRoom.jsx'
import BunnyGarden from './components/BunnyGarden.jsx'
import Petals from './components/Petals.jsx'

const hints = {
  outside: 'Knock on the door, peek through the window, or slip past the rose archway',
  bunnies: 'Click a painting to look closer — or take the door back outside',
  kitties: 'Miss Kitty insists you admire every portrait — the door leads back outside',
  garden: 'Say hello to the bunnies — their favorite paintings hang on the fence',
}

function App() {
  const [page, setPage] = useState('outside')
  const [phase, setPhase] = useState('idle')
  const [origin, setOrigin] = useState({ x: '50vw', y: '50vh' })
  const [letterOpen, setLetterOpen] = useState(false)
  const busy = useRef(false)

  // Pagpasok sa bahay: sumisisid ang camera diretso sa pinto o
  // bintanang kinlik habang dumidilim — tapos unti-unting liliwanag
  // na nasa loob ka na ng kwarto.
  const navigate = useCallback(
    (next, event) => {
      if (next === page || busy.current) return
      busy.current = true
      if (event && typeof event.clientX === 'number' && event.clientX > 0) {
        setOrigin({ x: `${event.clientX}px`, y: `${event.clientY}px` })
      } else {
        setOrigin({ x: '50vw', y: '45vh' })
      }
      setPhase('leaving')
      setTimeout(() => {
        setPage(next)
        window.scrollTo({ top: 0, behavior: 'instant' })
        setPhase('entering')
      }, 760)
      setTimeout(() => {
        setPhase('idle')
        busy.current = false
      }, 1650)
    },
    [page]
  )

  let scene
  if (page === 'outside') {
    scene = <Outside onNavigate={navigate} onOpenLetter={() => setLetterOpen(true)} />
  } else if (page === 'bunnies') {
    scene = <GalleryRoom onNavigate={navigate} />
  } else if (page === 'kitties') {
    scene = <KittyRoom onNavigate={navigate} />
  } else {
    scene = <BunnyGarden onNavigate={navigate} />
  }

  return (
    <div className="world">
      <Petals />

      <div
        className={`stage phase-${phase}`}
        style={{ '--zoom-x': origin.x, '--zoom-y': origin.y }}
        key={page}
      >
        {scene}
      </div>

      {/* dumidilim habang tumatawid ng pinto */}
      <div className={`threshold ${phase !== 'idle' ? `threshold-${phase}` : ''}`} aria-hidden="true" />

      <p className="brand">Hello Bunny Cottage</p>

      <div className="hint-bar" role="status">
        <span className="hint-bar-label">Explorer</span>
        <span className="hint-bar-text">{hints[page]}</span>
      </div>

      {letterOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="A letter from the keeper">
          <div className="lightbox-backdrop" onClick={() => setLetterOpen(false)} />
          <div className="lightbox-card letter-card">
            <p className="script-line">a letter from the keeper</p>
            <p className="letter-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
              veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
              commodo consequat.
            </p>
            <p className="letter-text">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
              dolore eu fugiat nulla pariatur.
            </p>
            <p className="script-caption">with love, the keeper</p>
            <button type="button" className="btn" onClick={() => setLetterOpen(false)}>
              Tuck it back
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
