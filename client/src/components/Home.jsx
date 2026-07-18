import {
  Bunny,
  Kitty,
  CottageHouse,
  GardenGate,
  PicketFence,
  RoseVine,
  Sparkle,
} from './Decor.jsx'

// Ang harapan ng cottage: i-click ang pinto, bintana, o gate
// para "pumasok" sa kanya-kanyang room — doon nagzu-zoom ang camera.
export default function Home({ onNavigate }) {
  return (
    <section className="home">
      <div className="home-stage">
        <Sparkle size={18} className="twinkle home-spark home-spark-1" />
        <Sparkle size={12} className="twinkle home-spark home-spark-2" />
        <Sparkle size={14} className="twinkle home-spark home-spark-3" />

        <p className="script-line reveal">Once upon a time, in a little pink cottage</p>
        <h1 className="home-title reveal reveal-1">Hello Bunny Cottage</h1>
        <p className="home-subtitle reveal reveal-2">
          Lorem ipsum dolor sit amet — a tiny world of cartoon bunnies and one very
          fancy kitty. Knock on the door, peek through a window, or wander past the
          garden gate.
        </p>

        <div className="home-scene reveal reveal-3">
          <Bunny size={104} className="sway home-mascot" />
          <CottageHouse
            className="home-house"
            onDoor={(e) => onNavigate('bunnies', e)}
            onWindow={(e) => onNavigate('kitties', e)}
          />
          <div className="home-gate-wrap">
            <GardenGate className="home-gate" onEnter={(e) => onNavigate('garden', e)} />
          </div>
          <Kitty size={116} className="sway-late home-mascot" />
        </div>

        <div className="home-signs reveal reveal-4">
          <button type="button" className="sign" onClick={(e) => onNavigate('bunnies', e)}>
            <span className="sign-script">knock on the door</span>
            <span className="sign-label">The Bunny Room</span>
          </button>
          <button type="button" className="sign" onClick={(e) => onNavigate('kitties', e)}>
            <span className="sign-script">peek through the window</span>
            <span className="sign-label">The Kitty Parlor</span>
          </button>
          <button type="button" className="sign" onClick={(e) => onNavigate('garden', e)}>
            <span className="sign-script">wander past the gate</span>
            <span className="sign-label">The Rose Garden</span>
          </button>
        </div>
      </div>

      <RoseVine className="divider reveal reveal-5" />
      <PicketFence className="home-fence reveal reveal-5" />
    </section>
  )
}
