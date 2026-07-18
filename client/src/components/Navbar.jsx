import { Rose } from './Decor.jsx'

const links = [
  { id: 'home', label: 'The Cottage' },
  { id: 'bunnies', label: 'Bunny Room' },
  { id: 'kitties', label: 'Kitty Parlor' },
  { id: 'garden', label: 'Rose Garden' },
  { id: 'keeper', label: 'The Keeper' },
]

export default function Navbar({ page, onNavigate }) {
  return (
    <header className="navbar">
      <button type="button" className="navbar-brand" onClick={(e) => onNavigate('home', e)}>
        <Rose size={22} />
        <span>Hello Bunny Cottage</span>
        <Rose size={22} />
      </button>
      <nav className="navbar-links" aria-label="Cottage rooms">
        {links.map((l) => (
          <button
            key={l.id}
            type="button"
            className={`navbar-link ${page === l.id ? 'navbar-link-active' : ''}`}
            aria-current={page === l.id ? 'page' : undefined}
            onClick={(e) => onNavigate(l.id, e)}
          >
            {l.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
