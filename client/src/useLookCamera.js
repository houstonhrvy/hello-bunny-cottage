import { useEffect, useRef, useState } from 'react'

// Ibinabahagi na mouse-look camera hook — ginagamit ng hallway at
// ng lahat ng 3D room. Ang tingin ay umiikot nang bahagya sabay sa
// galaw ng mouse sa loob ng screen.
export function useLookCamera({ maxYaw = 16, maxPitch = 9 } = {}) {
  const [look, setLook] = useState({ x: 0, y: 0 })
  const raf = useRef(0)

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const apply = (clientX, clientY) => {
    const nx = clientX / window.innerWidth - 0.5
    const ny = clientY / window.innerHeight - 0.5
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => setLook({ x: nx, y: ny }))
  }

  const onMouseMove = (e) => apply(e.clientX, e.clientY)

  // Sa touch device (walang mouse), ang paghila ang umiikot sa tingin.
  const onTouchMove = (e) => {
    const t = e.touches[0]
    if (t) apply(t.clientX, t.clientY)
  }

  return {
    onMouseMove,
    onTouchMove,
    rotateY: look.x * maxYaw,
    rotateX: -look.y * maxPitch,
  }
}
