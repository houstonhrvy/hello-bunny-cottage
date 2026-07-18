import { Bunny, Kitty, Flower, Sparkle, Heart, Strawberry } from './Decor.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Flower size={44} className="float-slow hero-deco hero-deco-1" />
      <Sparkle size={22} className="twinkle hero-deco hero-deco-2" />
      <Heart size={26} className="float-fast hero-deco hero-deco-3" />
      <Strawberry size={40} className="float-slow hero-deco hero-deco-4" />
      <Sparkle size={16} className="twinkle hero-deco hero-deco-5" />

      <div className="hero-mascots">
        <Bunny size={110} className="bounce" />
        <Kitty size={120} className="wobble" />
      </div>

      <p className="hero-kicker">﹒🌷﹒ once upon a time in a little pink cottage ﹒🌷﹒</p>
      <h1 className="hero-title">
        Lorem Ipsum, <span className="hero-title-accent">Cozy Creative</span>
      </h1>
      <p className="hero-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit — baking dreamy little
        websites with ribbons, bunnies, and a sprinkle of strawberry magic. 🍓
      </p>

      <div className="hero-actions">
        <a className="btn btn-primary" href="#projects">
          🧺 Peek at my projects
        </a>
        <a className="btn btn-outline" href="#faq">
          🫖 Sit for some tea
        </a>
      </div>
    </section>
  )
}
