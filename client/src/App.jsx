import { useCallback, useRef, useState } from 'react'
import Outside from './components/Outside.jsx'
import Hallway from './components/Hallway.jsx'
import GalleryRoom from './components/GalleryRoom.jsx'
import KittyRoom from './components/KittyRoom.jsx'
import BunnyGarden from './components/BunnyGarden.jsx'
import Petals from './components/Petals.jsx'

const hints = {
  outside: 'Climb the marble steps and through the great doors to enter the museum — every gallery opens off the grand hall inside. Follow the cat for a peek at the kitty salon',
  hallway:
    'Drag or move the mouse to look around, drag up or scroll to walk — tap any painting to step up and view it up close. Bunny gallery left, kitty salon right, sculpture garden ahead; on a phone, tap a room below to go straight there.',
  bunnies: 'Click a canvas to view it up close — the door returns you to the hall',
  kitties: 'Every portrait in the salon deserves a closer look — the door returns you to the hall',
  garden: 'Wander the sculpture garden — works on paper hang along the far wall',
}

function App() {
  const [page, setPage] = useState('hallway')
  const [veil, setVeil] = useState(false)
  const [noReveal, setNoReveal] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const busy = useRef(false)

  // Ang paglalakad ay ginagawa ng bawat eksena mismo. Kapag ang
  // pagpasok ay dumaan sa bukas na pinto (instant), DIRETSO ang
  // swap — ang butas ng pinto na puno ng kabilang eksena ang
  // nagiging buong screen, walang fade na sisira sa ilusyon.
  const navigate = useCallback(
    (next, opts = {}) => {
      if (next === page || busy.current) return
      busy.current = true
      if (opts.instant) {
        // nakita na ang kwarto sa preview habang papasok — huwag nang
        // ulitin ang mga reveal animation pagdating
        setNoReveal(true)
        setPage(next)
        window.scrollTo({ top: 0, behavior: 'instant' })
        setTimeout(() => {
          busy.current = false
        }, 80)
        return
      }
      setNoReveal(false)
      setVeil(true)
      setTimeout(() => {
        setPage(next)
        window.scrollTo({ top: 0, behavior: 'instant' })
        setTimeout(() => {
          setVeil(false)
          busy.current = false
        }, 70)
      }, 140)
    },
    [page]
  )

  let scene
  if (page === 'outside') {
    scene = <Outside onNavigate={navigate} onOpenLetter={() => setLetterOpen(true)} />
  } else if (page === 'hallway') {
    scene = <Hallway onNavigate={navigate} />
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

      <div className={`stage ${noReveal ? 'no-reveal' : ''}`} key={page}>
        {scene}
      </div>

      <div className={`veil ${veil ? 'veil-on' : ''}`} aria-hidden="true" />

      <p className="brand">Le Petit Musée</p>

      <div className="hint-bar" role="status">
        <span className="hint-bar-label">Explorer</span>
        <span className="hint-bar-text">{hints[page]}</span>
      </div>

      {letterOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="A note from the curator">
          <div className="lightbox-backdrop" onClick={() => setLetterOpen(false)} />
          <div className="lightbox-card letter-card">
            <p className="script-line">a note from the curator</p>
            <p className="letter-text">
              Welcome to Le Petit Musée. Our collection gathers the finest portraits
              of bunnies and cats ever set to canvas — take your time in each wing,
              lean in close, and let the little residents show you around.
            </p>
            <p className="letter-text">
              The sculpture garden lies beyond the grand hall, open-air and
              weather permitting. Please do feed the models.
            </p>
            <p className="script-caption">— the curator</p>
            <button type="button" className="btn" onClick={() => setLetterOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
