import { Bunny, Kitty, PicketFence, Rose } from './Decor.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-garden">
        <Rose size={26} className="footer-rose" />
        <Bunny size={64} className="sway" />
        <Kitty size={72} className="sway-late" />
        <Rose size={26} className="footer-rose" />
      </div>
      <PicketFence className="footer-fence" />
      <div className="footer-bar">
        <p>made with love in a little pink cottage · lorem ipsum © {new Date().getFullYear()}</p>
        <p className="footer-links">
          <a href="#">GitHub</a>
          <span aria-hidden="true"> ❦ </span>
          <a href="#">Instagram</a>
          <span aria-hidden="true"> ❦ </span>
          <a href="#">Pinterest</a>
        </p>
      </div>
    </footer>
  )
}
