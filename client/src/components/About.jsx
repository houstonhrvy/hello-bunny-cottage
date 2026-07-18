import { Bunny, Flower } from './Decor.jsx'

export default function About() {
  return (
    <section className="section" id="about">
      <h2 className="section-title">
        <Flower size={30} /> About Me <Flower size={30} />
      </h2>
      <div className="about-card">
        <div className="about-portrait">
          <div className="about-portrait-frame">
            <Bunny size={120} />
          </div>
          <p className="about-portrait-caption">﹙me, probably ♡﹚</p>
        </div>
        <div className="about-text">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
            fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum. 🎀
          </p>
          <div className="about-tags">
            {['🌷 Lorem', '🐰 Ipsum', '🍓 Dolor', '🎀 Sit Amet', '🫖 Consectetur'].map(
              (tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
