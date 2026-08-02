// Bawat artwork sa gallery ay isang maliit na eksena.
// Ang bawat elemento ay naka-PORSYENTO ng lapad ng frame (w prop),
// kaya sumasabay ang laki ng mga mascot sa laki ng frame —
// zoom-proof at responsive sa kahit anong sukat ng kwadro.
import {
  Bunny,
  SleepyBunny,
  Kitty,
  Bow,
  Rose,
  Strawberry,
  Teacup,
  Balloon,
  Butterfly,
  Cupcake,
  YarnBall,
  LoveLetter,
  FlowerCrown,
  Moon,
  WateringCan,
  Basket,
  Sparkle,
  PicketFence,
  GardenGate,
  CottageHouse,
} from './Decor.jsx'

function Spot({ x, y, w, children, flip = false, rotate = 0 }) {
  return (
    <div
      className="scene-spot"
      style={{
        left: `${x}%`,
        bottom: `${y}%`,
        width: `${w}%`,
        transform: `translateX(-50%) ${flip ? 'scaleX(-1)' : ''} rotate(${rotate}deg)`,
      }}
    >
      {children}
    </div>
  )
}

export const scenes = {
  'bunny-strawberry': () => (
    <div className="scene scene-meadow">
      <Spot x={38} y={12} w={29}><Bunny /></Spot>
      <Spot x={68} y={10} w={16}><Strawberry /></Spot>
      <Spot x={14} y={8} w={8}><Rose /></Spot>
      <Spot x={86} y={40} w={5}><Sparkle /></Spot>
    </div>
  ),
  'bunny-teatime': () => (
    <div className="scene scene-room">
      <Spot x={40} y={14} w={28}><Bunny /></Spot>
      <Spot x={72} y={12} w={15}><Teacup /></Spot>
      <Spot x={16} y={52} w={11}><Bow /></Spot>
    </div>
  ),
  'bunny-nap': () => (
    <div className="scene scene-night">
      <Spot x={42} y={10} w={29}><SleepyBunny /></Spot>
      <Spot x={82} y={62} w={15}><Moon /></Spot>
      <Spot x={18} y={66} w={4.5}><Sparkle /></Spot>
      <Spot x={66} y={74} w={3}><Sparkle /></Spot>
    </div>
  ),
  'bunny-balloon': () => (
    <div className="scene scene-meadow">
      <Spot x={44} y={12} w={27.5}><Bunny /></Spot>
      <Spot x={68} y={34} w={14}><Balloon /></Spot>
      <Spot x={16} y={10} w={7.5}><Rose /></Spot>
    </div>
  ),
  'bunny-basket': () => (
    <div className="scene scene-meadow">
      <Spot x={36} y={12} w={28}><Bunny /></Spot>
      <Spot x={70} y={8} w={18}><Basket /></Spot>
      <Spot x={88} y={44} w={8}><Butterfly /></Spot>
    </div>
  ),
  'bunny-butterfly': () => (
    <div className="scene scene-meadow">
      <Spot x={44} y={12} w={29}><Bunny /></Spot>
      <Spot x={64} y={64} w={12.5}><Butterfly /></Spot>
      <Spot x={14} y={10} w={7}><Rose /></Spot>
      <Spot x={84} y={12} w={8}><Rose /></Spot>
    </div>
  ),

  'kitty-portrait': () => (
    <div className="scene scene-room">
      <Spot x={50} y={14} w={35}><Kitty /></Spot>
      <Spot x={16} y={60} w={5}><Sparkle /></Spot>
      <Spot x={84} y={64} w={4}><Sparkle /></Spot>
    </div>
  ),
  'kitty-teatime': () => (
    <div className="scene scene-room">
      <Spot x={42} y={16} w={31}><Kitty /></Spot>
      <Spot x={76} y={12} w={16}><Teacup /></Spot>
    </div>
  ),
  'kitty-cupcake': () => (
    <div className="scene scene-room">
      <Spot x={40} y={16} w={30.5}><Kitty /></Spot>
      <Spot x={74} y={12} w={16}><Cupcake /></Spot>
      <Spot x={88} y={52} w={4.5}><Sparkle /></Spot>
    </div>
  ),
  'kitty-yarn': () => (
    <div className="scene scene-room">
      <Spot x={44} y={18} w={31}><Kitty /></Spot>
      <Spot x={74} y={10} w={14.5}><YarnBall /></Spot>
    </div>
  ),
  'kitty-letter': () => (
    <div className="scene scene-room">
      <Spot x={42} y={16} w={31}><Kitty /></Spot>
      <Spot x={75} y={14} w={16}><LoveLetter /></Spot>
    </div>
  ),
  'kitty-crown': () => (
    <div className="scene scene-meadow">
      <Spot x={50} y={12} w={33}><Kitty /></Spot>
      <Spot x={50} y={62} w={26}><FlowerCrown /></Spot>
      <Spot x={14} y={10} w={7.5}><Rose /></Spot>
      <Spot x={86} y={10} w={7.5}><Rose /></Spot>
    </div>
  ),

  'garden-home': () => (
    <div className="scene scene-meadow">
      <Spot x={50} y={8} w={66}><CottageHouse /></Spot>
    </div>
  ),
  'garden-picnic': () => (
    <div className="scene scene-meadow">
      <div className="scene-blanket" />
      <Spot x={32} y={18} w={24}><Bunny /></Spot>
      <Spot x={66} y={18} w={27}><Kitty /></Spot>
      <Spot x={50} y={12} w={11}><Cupcake /></Spot>
    </div>
  ),
  'garden-gate': () => (
    <div className="scene scene-meadow">
      <Spot x={50} y={6} w={47}><GardenGate onEnter={() => {}} /></Spot>
      <Spot x={16} y={8} w={8}><Rose /></Spot>
      <Spot x={84} y={8} w={8}><Rose /></Spot>
    </div>
  ),
  'garden-watering': () => (
    <div className="scene scene-meadow">
      <Spot x={38} y={12} w={27.5}><Bunny /></Spot>
      <Spot x={70} y={10} w={17.5}><WateringCan /></Spot>
      <Spot x={86} y={8} w={7.5}><Rose /></Spot>
    </div>
  ),
  'garden-fence': () => (
    <div className="scene scene-meadow">
      <div className="scene-fence-wrap"><PicketFence /></div>
      <Spot x={34} y={10} w={25}><Bunny /></Spot>
      <Spot x={66} y={10} w={27.5}><Kitty /></Spot>
    </div>
  ),
  'garden-goodnight': () => (
    <div className="scene scene-night">
      <Spot x={36} y={10} w={27.5}><SleepyBunny /></Spot>
      <Spot x={68} y={12} w={28}><Kitty /></Spot>
      <Spot x={86} y={66} w={14}><Moon /></Spot>
      <Spot x={16} y={70} w={4}><Sparkle /></Spot>
      <Spot x={52} y={78} w={3}><Sparkle /></Spot>
    </div>
  ),
}
