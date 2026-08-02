import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  RoseVine,
  HangingVine,
  PottedPlant,
  HallLamp,
  MonaBunny,
  WallSconce,
} from './Decor.jsx'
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
 
// LAHAT ng camera pose ay parehong hugis (translate3d + rotateY +
// rotateX) para per-function ang CSS interpolation — predictable
// ang landas, hindi matrix decomposition na tumatagos sa pader.
// Na-verify ang mga pose na ito sa headless browser screenshots.

// LAHAT ng camera pose sa vw/vh para proportional kahit anong
// zoom — kapareho ng mga plane na naka-vw na rin.
// (dating px @1280: ÷12.8 = vw; y offsets @900: ÷9 = vh)

// Sadyang MALIIT lang ang galaw ng camera kapag pumipindot ng pinto —
// hindi na buong 90° na paglingon, kundi banayad na paglapit/paglingon
// lang (∓20°), walang lateral na paggalaw (tx=0 palagi). Dahil walang
// tx shift, hindi kailanman lumalapit ang camera sa gilid ng pader —
// ligtas ito kahit anong aspect ratio o laki ng browser/zoom, dahil
// hindi ito nakadepende sa eksaktong sukat ng viewport (proportional
// na vw/vh lang). Na-verify sa headless browser: kahit sabay na
// magbago ang rotation at translateZ dito (maliit na sukat), eksaktong
// stable ang lapad ng pinto (327→330px) at makinis/walang biglaang
// jump ang paggalaw sa buong 1.05s na transition.

// Phase A: diretsong lakad sa GITNA ng corridor (translate lang).
const APPROACH_TARGETS = {
  bunnies: 'translate3d(0vw, -4.4vh, 44.5vw) rotateY(0deg) rotateX(0deg)',
  kitties: 'translate3d(0vw, -4.4vh, 44.5vw) rotateY(0deg) rotateX(0deg)',
  garden: 'translate3d(0vw, -5.5vh, 74.2vw) rotateY(0deg) rotateX(0deg)',
}

// Phase B: BANAYAD na paglingon papunta sa pinto — maliit na anggulo
// lang (∓20°) at bahagyang paglapit (tz), WALANG tx shift kailanman.
const LEAN_TARGETS = {
  bunnies: 'translate3d(0vw, -4.4vh, 55vw) rotateY(-20deg) rotateX(0deg)',
  kitties: 'translate3d(0vw, -4.4vh, 55vw) rotateY(20deg) rotateX(0deg)',
}

const FACE_TARGETS = {
  garden: 'translate3d(0vw, -5.5vh, 74.2vw) rotateY(0deg) rotateX(0deg)',
  outside: 'translate3d(0vw, 0vh, -28vw) rotateY(0deg) rotateX(0deg)',
}

// Phase C: hakbang papasok sa bukas na pintuan — translate lang muli,
// nakatutok pa rin ang rotationY sa banayad na anggulo (walang
// pagbabago), tx=0 pa rin.
const THROUGH_TARGETS = {
  bunnies: 'translate3d(0vw, -4.4vh, 85vw) rotateY(-20deg) rotateX(0deg)',
  kitties: 'translate3d(0vw, -4.4vh, 85vw) rotateY(20deg) rotateX(0deg)',
  garden: 'translate3d(0vw, -5.5vh, 105vw) rotateY(0deg) rotateX(0deg)',
}

// scroll depth sa vw units
const MAX_DEPTH = 78
const noop = () => {}

const BunnyBerry = scenes['bunny-strawberry']
const BunnyBalloon = scenes['bunny-balloon']
const BunnyBasket = scenes['bunny-basket']
const BunnyNap = scenes['bunny-nap']
const KittyPortrait = scenes['kitty-portrait']
const KittyCupcake = scenes['kitty-cupcake']
const KittyTea = scenes['kitty-teatime']
const KittyCrown = scenes['kitty-crown']
const GardenPicnic = scenes['garden-picnic']

// Isang naka-frame na painting sa pader — clickable para lumapit
// (zoom) at tingnan nang malapitan, gaya ng totoong museo.
function Art({ children, title, className, onOpen }) {
  const ref = useRef(null)
  const open = () => {
    if (ref.current && onOpen) {
      onOpen({ node: children, title, rect: ref.current.getBoundingClientRect() })
    }
  }
  return (
    <div
      ref={ref}
      className={`hall-art ${className}`}
      role="button"
      tabIndex={0}
      aria-label={`View ${title} up close`}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          open()
        }
      }}
    >
      <span className="hall-art-glowpool" aria-hidden="true" />
      <span className="hall-art-beam" aria-hidden="true" />
      {children}
    </div>
  )
}

export default function Hallway({ onNavigate, preview = false }) {
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [depth, setDepth] = useState(0)
  const [entered, setEntered] = useState(preview)
  const [walk, setWalk] = useState(null)
  const [openDoor, setOpenDoor] = useState(null)
  const [zoom, setZoom] = useState(null)
  const [closing, setClosing] = useState(false)
  const raf = useRef(0)
  const depthRef = useRef(0)
  const busy = useRef(false)
  const touch = useRef(null)
  const stageRef = useRef(null)

  useEffect(() => {
    if (preview) return
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setEntered(true))
    )
    return () => cancelAnimationFrame(id)
  }, [preview])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const onMove = (e) => {
    if (preview || walk || busy.current || zoom) return
    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => setLook({ x: nx, y: ny }))
  }

  // (A) lakad nang DERETSO sa gitna [translate] → (B) banayad na
  // paglingon papunta sa pinto, walang tx shift [maliit na rotate +
  // tz] → bumukas ang panel, kita agad ang kwarto → (C) hakbang
  // papasok [translate] → lipat.
  const walkTo = (page) => {
    if (preview || busy.current || zoom) return
    busy.current = true
    if (page === 'outside') {
      setWalk(FACE_TARGETS.outside)
      setTimeout(() => onNavigate(page), 920)
      return
    }
    setWalk(APPROACH_TARGETS[page])
    if (page === 'garden') {
      // nakaharap na sa dulo — diretso sa pagbukas
      setTimeout(() => setOpenDoor(page), 900)
      setTimeout(() => setWalk(THROUGH_TARGETS[page]), 1800)
      setTimeout(() => onNavigate(page, { instant: true }), 2420)
      return
    }
    setTimeout(() => setWalk(LEAN_TARGETS[page]), 850)
    setTimeout(() => setOpenDoor(page), 1900)
    setTimeout(() => setWalk(THROUGH_TARGETS[page]), 2300)
    // instant swap — walang fade; ang butas ng pinto ang buong view
    setTimeout(() => onNavigate(page, { instant: true }), 2900)
  }

  const onWheel = (e) => {
    if (preview || walk || busy.current || zoom) return
    // i-convert ang scroll pixels sa vw para proportional sa zoom
    const deltaVw = (e.deltaY * 0.85) / window.innerWidth * 100
    const next = depthRef.current + deltaVw
    if (next < -13.5) {
      walkTo('outside')
      return
    }
    const clamped = Math.min(MAX_DEPTH, Math.max(-12.5, next))
    depthRef.current = clamped
    setDepth(clamped)
  }

  // Touch: walang mouse/scroll sa telepono, kaya ang isang-daliring
  // paghila ang gumagalaw — pahalang = lingon, pataas = lakad papasok
  // (pababa = atras). May mga button din sa ibaba para tiyak na
  // ma-navigate kahit hindi maglaro ng paghila.
  const onTouchStart = (e) => {
    if (preview || walk || busy.current || zoom) return
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY, depth: depthRef.current }
  }

  const onTouchMove = (e) => {
    if (preview || walk || busy.current || zoom || !touch.current) return
    const t = e.touches[0]
    const s = touch.current
    const nx = t.clientX / window.innerWidth - 0.5
    const dyVw = ((s.y - t.clientY) / window.innerWidth) * 100 * 1.35
    let next = s.depth + dyVw
    if (next < -13.5) {
      touch.current = null
      walkTo('outside')
      return
    }
    next = Math.min(MAX_DEPTH, Math.max(-12.5, next))
    depthRef.current = next
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      setLook({ x: nx, y: 0 })
      setDepth(next)
    })
  }

  const onTouchEnd = () => {
    touch.current = null
  }

  // ── Click-to-zoom: lumapit sa isang painting gaya ng paglakad
  // papunta dito, hanggang nakasentro at malapitan (readable). ──
  const openArt = ({ node, title, rect }) => {
    if (preview || walk || busy.current || zoom) return
    setClosing(false)
    setZoom({ node, title, rect })
  }

  // FLIP: umpisa mula sa eksaktong pwesto ng kwadro sa pader → dahan-
  // dahang lumaki papuntang gitna (eased). Kalkulado sa px kaya tama
  // sa kahit anong laki ng screen (mobile included).
  useLayoutEffect(() => {
    const el = stageRef.current
    if (!zoom || !el) return
    const s = el.getBoundingClientRect()
    const r = zoom.rect
    if (!s.width || !r.width) return
    const scale = r.width / s.width
    const tx = r.left + r.width / 2 - (s.left + s.width / 2)
    const ty = r.top + r.height / 2 - (s.top + s.height / 2)
    el.style.transition = 'none'
    el.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`
    el.style.opacity = '0.35'
    void el.offsetWidth
    el.style.transition = ''
    el.style.transform = ''
    el.style.opacity = ''
  }, [zoom])

  const closeArt = () => {
    const el = stageRef.current
    if (!el || !zoom) {
      setZoom(null)
      return
    }
    const s = el.getBoundingClientRect()
    const r = zoom.rect
    const scale = r.width / s.width
    const tx = r.left + r.width / 2 - (s.left + s.width / 2)
    const ty = r.top + r.height / 2 - (s.top + s.height / 2)
    setClosing(true)
    el.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`
    el.style.opacity = '0'
    setTimeout(() => {
      setZoom(null)
      setClosing(false)
    }, 520)
  }

  useEffect(() => {
    if (!zoom) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeArt()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom])

  const camera = preview
    ? 'translate3d(0vw, 0vh, -2.3vw) rotateY(0deg) rotateX(0deg)'
    : walk
      ? walk
      : entered
        ? `translate3d(0vw, 0vh, ${depth.toFixed(2)}vw) rotateY(${(look.x * 14).toFixed(2)}deg) rotateX(${(-look.y * 8).toFixed(2)}deg)`
        : 'translate3d(0vw, 0vh, -23.4vw) rotateY(0deg) rotateX(0deg)'

  const slow = !preview && (walk || !entered)

  return (
    <div
      className={`hallway ${preview ? 'hallway-preview' : ''} ${zoom ? 'hall-art-open' : ''}`}
      onMouseMove={onMove}
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className="hall-viewport">
        <div className={`hall-camera ${slow ? 'hall-camera-slow' : ''}`} style={{ transform: camera }}>
          {/* sahig na may mga tumamang liwanag ng lampara */}
          <div className="hall-plane hall-floor">
            <div className="hall-runner" />
          </div>

          {/* kisame */}
          <div className="hall-plane hall-ceiling" />

          {/* pang-seal na extension ng mga pader sa likod ng camera —
              dekorasyon lang; hiwalay sa main walls dahil sira ang
              click hit-testing ng mga plane na tumatawid sa camera */}
          <div className="hall-plane hall-wall hall-wall-near hall-wall-near-left" aria-hidden="true" />
          <div className="hall-plane hall-wall hall-wall-near hall-wall-near-right" aria-hidden="true" />

          {/* kaliwang pader — papunta sa Bunny Gallery */}
          <div className="hall-plane hall-wall hall-wall-left">
            <RoseVine className="hall-garland" />
            <HangingVine className="hall-tendril hall-tendril-1" />
            <Art className="hall-art-lg hall-art-a" title="Strawberry Bunny" onOpen={openArt}>
              <BunnyBerry />
            </Art>
            <ExitDoor
              label="bunny gallery"
              motif="bunny"
              open={openDoor === 'bunnies'}
              preview={preview ? null : <GalleryRoom peek onNavigate={noop} />}
              onExit={() => walkTo('bunnies')}
              className="hall-door"
            />
            <Art className="hall-art-gold hall-art-mona" title="Mona Bunny" onOpen={openArt}>
              <MonaBunny />
            </Art>
            <Art className="hall-art-sm hall-art-b" title="Balloon Bunny" onOpen={openArt}>
              <BunnyBalloon />
            </Art>
            <Art className="hall-art-md hall-art-c" title="Basket Bunny" onOpen={openArt}>
              <BunnyBasket />
            </Art>
            <Art className="hall-art-sm hall-art-d" title="Moonlit Bunny" onOpen={openArt}>
              <BunnyNap />
            </Art>
            <WallSconce className="hall-sconce hall-sconce-1" />
            <WallSconce className="hall-sconce hall-sconce-2" />
            <div className="hall-wall-shade hall-wall-shade-left" aria-hidden="true" />
          </div>

          {/* kanang pader — papunta sa Kitty Salon */}
          <div className="hall-plane hall-wall hall-wall-right">
            <RoseVine className="hall-garland" />
            <HangingVine className="hall-tendril hall-tendril-1" />
            <Art className="hall-art-lg hall-art-a" title="Miss Kitty" onOpen={openArt}>
              <KittyPortrait />
            </Art>
            <ExitDoor
              label="kitty salon"
              motif="kitty"
              open={openDoor === 'kitties'}
              preview={preview ? null : <KittyRoom peek onNavigate={noop} />}
              onExit={() => walkTo('kitties')}
              className="hall-door"
            />
            <Art className="hall-art-md hall-art-mona" title="A Little Picnic" onOpen={openArt}>
              <GardenPicnic />
            </Art>
            <Art className="hall-art-sm hall-art-b" title="Cupcake Kitty" onOpen={openArt}>
              <KittyCupcake />
            </Art>
            <Art className="hall-art-md hall-art-c" title="Teatime Kitty" onOpen={openArt}>
              <KittyTea />
            </Art>
            <Art className="hall-art-sm hall-art-d" title="Crowned Kitty" onOpen={openArt}>
              <KittyCrown />
            </Art>
            <WallSconce className="hall-sconce hall-sconce-1" />
            <WallSconce className="hall-sconce hall-sconce-2" />
            <div className="hall-wall-shade hall-wall-shade-right" aria-hidden="true" />
          </div>

          {/* dulo ng pasilyo — pinto papunta sa hardin */}
          <div className="hall-plane hall-end">
            <div className="hall-end-arch" aria-hidden="true" />
            <RoomWindow className="hall-end-window hall-end-window-l" />
            <RoomWindow className="hall-end-window hall-end-window-r" />
            <RoseVine className="hall-end-garland" />
            <ExitDoor
              label="sculpture garden"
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

      {/* zoom overlay — paglapit sa kwadro, nakasentro at readable */}
      {!preview && zoom && (
        <div
          className={`art-zoom ${closing ? 'art-zoom-closing' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={`${zoom.title}, up close`}
        >
          <div className="art-zoom-backdrop" onClick={closeArt} />
          <div className="art-zoom-stage" ref={stageRef}>
            <div className="art-zoom-frame">
              <div className="art-zoom-art">{zoom.node}</div>
              <p className="art-zoom-plaque">{zoom.title}</p>
            </div>
          </div>
          <button type="button" className="art-zoom-close" onClick={closeArt}>
            ← Back to the hall
          </button>
        </div>
      )}

      {!preview && (
        <button type="button" className="hall-back" onClick={() => walkTo('outside')}>
          <span className="script-line hall-back-script">turn around</span>
          <span className="hall-back-label">Step Back Outside</span>
        </button>
      )}

      {/* Mga tuwirang button — mahalaga sa touch device kung saan
          walang mouse-look o scroll. Nakatago sa desktop (CSS). */}
      {!preview && (
        <nav className="hall-nav" aria-label="Choose a gallery to visit">
          <button type="button" className="hall-nav-btn" onClick={() => walkTo('bunnies')}>
            🐰 Bunny Gallery
          </button>
          <button type="button" className="hall-nav-btn" onClick={() => walkTo('kitties')}>
            🐱 Kitty Salon
          </button>
          <button type="button" className="hall-nav-btn" onClick={() => walkTo('garden')}>
            🌿 Sculpture Garden
          </button>
          <button type="button" className="hall-nav-btn hall-nav-out" onClick={() => walkTo('outside')}>
            ← Step Outside
          </button>
        </nav>
      )}
    </div>
  )
}
