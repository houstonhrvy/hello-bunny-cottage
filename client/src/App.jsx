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

const PORTAL_MS = 950

function App() {
  const [page, setPage] = useState('outside')
  const [portal, setPortal] = useState(null)
  const [skipReveal, setSkipReveal] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const busy = useRef(false)

  // Pagpasok sa isang pinto o bintana: kita agad ang kabilang eksena
  // sa loob ng butas, tapos ang butas mismo ang lumalaki at lumalapit
  // sa atin hanggang mapuno ang screen — walang pagdilim, walang zoom
  // ng buong eksena; ang pintuan mismo ang dinadaanan natin.
  const navigate = useCallback(
    (next, portalInfo) => {
      if (next === page || busy.current) return
      busy.current = true

      const vw = window.innerWidth
      const vh = window.innerHeight
      const rect = portalInfo?.rect ?? {
        x: vw * 0.4,
        y: vh * 0.3,
        w: vw * 0.2,
        h: vh * 0.4,
      }
      const shape = portalInfo?.shape ?? 'arch'

      // sa umpisa, malayo pa ang kabilang eksena — nakasentro sa butas
      const s0 = Math.min(0.85, Math.max(0.5, (rect.h / vh) * 1.15))
      const cx = rect.x + rect.w / 2
      const cy = rect.y + rect.h / 2
      const tx = cx - (s0 * vw) / 2
      const ty = cy - (s0 * vh) / 2

      setPortal({ next, rect, shape, s0, tx, ty, expanded: false })
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          setPortal((p) => (p ? { ...p, expanded: true } : p))
        )
      )

      setTimeout(() => {
        setPage(next)
        setSkipReveal(true)
        setPortal(null)
        window.scrollTo({ top: 0, behavior: 'instant' })
        busy.current = false
      }, PORTAL_MS)
    },
    [page]
  )

  const renderScene = useCallback(
    (which, nav) => {
      if (which === 'outside') {
        return <Outside onNavigate={nav} onOpenLetter={() => setLetterOpen(true)} />
      }
      if (which === 'bunnies') return <GalleryRoom onNavigate={nav} />
      if (which === 'kitties') return <KittyRoom onNavigate={nav} />
      return <BunnyGarden onNavigate={nav} />
    },
    []
  )

  const noop = useCallback(() => {}, [])

  const portalStyle = portal
    ? portal.expanded
      ? { top: 0, left: 0, width: '100vw', height: '100vh', borderRadius: '0px' }
      : {
          top: portal.rect.y,
          left: portal.rect.x,
          width: portal.rect.w,
          height: portal.rect.h,
          borderRadius:
            portal.shape === 'arch'
              ? `${portal.rect.w / 2}px ${portal.rect.w / 2}px 10px 10px`
              : '10px',
        }
    : null

  const portalInnerStyle = portal
    ? portal.expanded
      ? { transform: 'translate(0px, 0px) scale(1)' }
      : { transform: `translate(${portal.tx}px, ${portal.ty}px) scale(${portal.s0})` }
    : null

  return (
    <div className="world">
      <Petals />

      <div className={`stage ${skipReveal ? 'no-reveal' : ''}`} key={page}>
        {renderScene(page, navigate)}
      </div>

      {portal && (
        <div className={`portal ${portal.expanded ? 'portal-expanded' : ''}`} style={portalStyle} aria-hidden="true">
          <div className="portal-inner" style={portalInnerStyle}>
            {renderScene(portal.next, noop)}
          </div>
        </div>
      )}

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
