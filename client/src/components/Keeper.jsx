import { Bunny, Rose, RoseVine } from './Decor.jsx'

const tags = ['Lorem', 'Ipsum', 'Dolor', 'Sit Amet', 'Consectetur']

// Ang tagapangalaga ng cottage — dating "About" page.
export default function Keeper() {
  return (
    <section className="section">
      <p className="script-line reveal">a page from the keeper's journal</p>
      <h2 className="section-title reveal reveal-1">The Keeper</h2>
      <RoseVine className="divider reveal reveal-1" />

      <div className="about-card reveal reveal-2">
        <div className="about-portrait">
          <div className="about-portrait-frame">
            <Bunny size={116} className="sway" />
          </div>
          <p className="script-caption">me, probably</p>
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
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <div className="about-tags">
            {tags.map((tag) => (
              <span key={tag} className="tag">
                <Rose size={14} /> {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
