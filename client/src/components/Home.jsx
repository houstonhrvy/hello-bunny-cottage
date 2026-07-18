import { Bunny, Kitty, Curtain, PicketFence, RoseVine, Sparkle } from './Decor.jsx'

export default function Home({ onNavigate }) {
  return (
    <section className="home">
      <Curtain className="home-curtain" />

      <div className="home-stage">
        <Sparkle size={18} className="twinkle home-spark home-spark-1" />
        <Sparkle size={12} className="twinkle home-spark home-spark-2" />
        <Sparkle size={14} className="twinkle home-spark home-spark-3" />

        <div className="home-mascots reveal">
          <Bunny size={120} className="sway" />
          <Kitty size={140} className="sway-late" />
        </div>

        <p className="script-line reveal reveal-1">Once upon a time, in a little pink cottage</p>
        <h1 className="home-title reveal reveal-2">Lorem Ipsum Dolor</h1>
        <p className="home-subtitle reveal reveal-3">
          Consectetur adipiscing elit — a cozy corner of the internet where soft
          websites are stitched together with ribbons, roses, and quiet mornings.
        </p>

        <div className="home-signs reveal reveal-4">
          <button type="button" className="sign" onClick={() => onNavigate('projects')}>
            <span className="sign-script">wander to</span>
            <span className="sign-label">The Projects</span>
          </button>
          <button type="button" className="sign" onClick={() => onNavigate('about')}>
            <span className="sign-script">meet</span>
            <span className="sign-label">The Keeper</span>
          </button>
          <button type="button" className="sign" onClick={() => onNavigate('faq')}>
            <span className="sign-script">sit for</span>
            <span className="sign-label">Some Tea</span>
          </button>
        </div>
      </div>

      <RoseVine className="divider reveal reveal-5" />
      <PicketFence className="home-fence reveal reveal-5" />
    </section>
  )
}
