import { useLookCamera } from '../useLookCamera.js'

// Balangkas ng isang tunay na 3D na kwarto — perspective + camera na
// umiikot sabay sa mouse, kapareho ng ginagamit sa hallway. Ang mga
// pader/sahig/kisame mismo ay ibinibigay ng bawat kwarto bilang
// children (gamit ang .room3d-* na CSS classes) dahil iba-iba ang
// laman ng bawat isa.
export default function Room3D({ className = '', maxYaw = 16, maxPitch = 9, children }) {
  const { onMouseMove, onTouchMove, rotateY, rotateX } = useLookCamera({ maxYaw, maxPitch })
  return (
    <div className={`room3d ${className}`} onMouseMove={onMouseMove} onTouchMove={onTouchMove}>
      <div className="room3d-viewport">
        <div
          className="room3d-camera"
          style={{
            // ang -30vw dito ay lumilipat sa buong silid papalayo sa
            // camera eye — kailangan ito dahil ang malapit (near) na
            // gilid ng mga pader (--roombuf) ay mas malaki kaysa sa
            // perspective distance; kung walang shift na ito, ang mga
            // gilid na iyon ay NASA LIKOD na ng camera (lumalabas
            // distorted/naka-clip). Kapareho ng epekto ng translateZ
            // na taglay ng hallway camera habang naglalakad.
            transform: `translateZ(-30vw) rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg)`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
