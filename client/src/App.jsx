import { useCallback, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import Gallery from './components/Gallery.jsx'
import Keeper from './components/Keeper.jsx'
import Footer from './components/Footer.jsx'
import Petals from './components/Petals.jsx'
import { Bow, CornerVine } from './components/Decor.jsx'

const rooms = {
  bunnies: {
    scriptLine: 'past the front door, down the burrow hall',
    title: 'The Bunny Room',
    blurb:
      'Lorem ipsum dolor sit amet — a wall of little portraits of the softest bunnies in the meadow.',
  },
  kitties: {
    scriptLine: 'through the lace-curtained window',
    title: 'The Kitty Parlor',
    blurb:
      'Consectetur adipiscing elit — where one very fancy kitty poses for her many, many portraits.',
  },
  garden: {
    scriptLine: 'past the gate, where the roses climb',
    title: 'The Rose Garden',
    blurb:
      'Sed do eiusmod tempor — sunny afternoons, picnics, and goodnights out among the roses.',
  },
}

function App() {
  const [page, setPage] = useState('home')
  const [phase, setPhase] = useState('idle')
  const [origin, setOrigin] = useState({ x: '50%', y: '50%' })
  const busy = useRef(false)
  const mainRef = useRef(null)

  // Itom-style na pagpasok: sumisisid ang camera diretso sa pinto
  // o bintanang kinlik — zoom papasok, tapos aahon sa bagong room.
  const navigate = useCallback(
    (next, event) => {
      if (next === page || busy.current) return
      busy.current = true
      const rect = mainRef.current?.getBoundingClientRect()
      if (rect && event && typeof event.clientX === 'number' && event.clientX > 0) {
        setOrigin({
          x: `${event.clientX - rect.left}px`,
          y: `${event.clientY - rect.top}px`,
        })
      } else {
        setOrigin({ x: '50%', y: '38%' })
      }
      setPhase('leaving')
      setTimeout(() => {
        setPage(next)
        window.scrollTo({ top: 0, behavior: 'instant' })
        setPhase('entering')
      }, 560)
      setTimeout(() => {
        setPhase('idle')
        busy.current = false
      }, 1200)
    },
    [page]
  )

  let content
  if (page === 'home') content = <Home onNavigate={navigate} />
  else if (page === 'keeper') content = <Keeper />
  else content = <Gallery room={page} {...rooms[page]} />

  return (
    <div className="garden">
      <Petals />
      <div className="frame">
        <span className="lace lace-top" aria-hidden="true" />
        <span className="lace lace-bottom" aria-hidden="true" />
        <span className="lace lace-left" aria-hidden="true" />
        <span className="lace lace-right" aria-hidden="true" />
        <Bow size={52} className="frame-bow frame-bow-left" />
        <Bow size={52} className="frame-bow frame-bow-right" />

        <div className="frame-inner">
          <CornerVine className="corner-vine corner-vine-tl" />
          <CornerVine className="corner-vine corner-vine-tr" />
          <CornerVine className="corner-vine corner-vine-bl" />
          <CornerVine className="corner-vine corner-vine-br" />

          <Navbar page={page} onNavigate={navigate} />
          <main
            ref={mainRef}
            className={`page-view phase-${phase}`}
            style={{ '--zoom-x': origin.x, '--zoom-y': origin.y }}
            key={page}
          >
            {content}
          </main>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default App
