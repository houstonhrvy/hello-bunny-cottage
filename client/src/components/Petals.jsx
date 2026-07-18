import { Petal } from './Decor.jsx'

// Rose petals na dahan-dahang nahuhulog sa background ng buong page.
const petals = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 7.3 + 2) % 96,
  delay: (i * 1.9) % 14,
  duration: 11 + (i % 5) * 2.5,
  scale: 0.65 + (i % 4) * 0.18,
}))

export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `scale(${p.scale})`,
          }}
        >
          <Petal />
        </span>
      ))}
    </div>
  )
}
