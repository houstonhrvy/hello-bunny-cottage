import { Kitty, Bow } from './Decor.jsx'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'The Cottage', href: '#cottage' },
  { label: 'Awards', href: '#awards' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="#top" className="navbar-brand">
        <Kitty size={44} />
        <span>Hello Bunny Cottage</span>
      </a>
      <nav className="navbar-links">
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <Bow size={34} className="navbar-bow" />
    </header>
  )
}
