import { Rose } from './Decor.jsx'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'diary', label: 'Diary' },
  { id: 'awards', label: 'Awards' },
  { id: 'faq', label: 'Tea Time' },
]

export default function Navbar({ page, onNavigate }) {
  return (
    <header className="navbar">
      <button type="button" className="navbar-brand" onClick={() => onNavigate('home')}>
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
            onClick={() => onNavigate(l.id)}
          >
            {l.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
