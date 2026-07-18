import { useCallback, useRef, useState } from 'react'
import Outside from './components/Outside.jsx'
import Hallway from './components/Hallway.jsx'
import GalleryRoom from './components/GalleryRoom.jsx'
import KittyRoom from './components/KittyRoom.jsx'
import BunnyGarden from './components/BunnyGarden.jsx'
import Petals from './components/Petals.jsx'

const hints = {
  outside: 'Knock on the front door to step inside — or peek through the window and the rose archway',
  hallway:
    'Move your mouse to look around and scroll to walk — bunny gallery on the left, kitty parlor on the right, the garden ahead. Scroll back at the entrance to step outside',
  bunnies: 'Click a painting to look closer — the door leads back to the hallway',
  kitties: 'Miss Kitty insists you admire every portrait — the door leads back to the hallway',
  garden: 'Say hello to the bunnies — their favorite paintings hang on the fence',
}

function App() {
  const [page, setPage] = useState('outside')
  const [veil, setVeil] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const busy = useRef(false)

  // Ang paglalakad ay ginagawa ng bawat eksena mismo (bumubukas ang
  // pinto, lumalakad ang camera); mabilis na malambot na kurap lang
  // ang pagitan ng mga eksena — walang pagdilim.
  const navigate = useCallback(
    (next) => {
      if (next === page || busy.current) return
      busy.current = true
      setVeil(true)
      setTimeout(() => {
        setPage(next)
        window.scrollTo({ top: 0, behavior: 'instant' })
        setTimeout(() => {
          setVeil(false)
          busy.current = false
        }, 90)
      }, 250)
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

      <div className="stage" key={page}>
        {scene}
      </div>

      <div className={`veil ${veil ? 'veil-on' : ''}`} aria-hidden="true" />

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
