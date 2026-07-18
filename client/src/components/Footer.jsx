import { Bunny, Kitty, PicketFence, Flower } from './Decor.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-garden">
        <Flower size={34} className="footer-flower" />
        <Bunny size={72} className="bounce" />
        <Kitty size={78} className="wobble" />
        <Flower size={34} petal="#f6b73c" className="footer-flower" />
      </div>
      <PicketFence className="footer-fence" />
      <div className="footer-bar">
        <p>
          made with 🩷 in a little pink cottage · lorem ipsum © {new Date().getFullYear()}
        </p>
        <p className="footer-links">
          <a href="#">GitHub</a> · <a href="#">Instagram</a> · <a href="#">Pinterest</a>
        </p>
      </div>
    </footer>
  )
}
