// Bawat artwork sa gallery ay isang maliit na eksena na binubuo
// ng mga mascot at props — parang mga pintura sa dingding ng cottage.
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

function Spot({ x, y, children, flip = false, rotate = 0 }) {
  return (
    <div
      className="scene-spot"
      style={{
        left: `${x}%`,
        bottom: `${y}%`,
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
      <Spot x={38} y={12}><Bunny size={92} /></Spot>
      <Spot x={68} y={10}><Strawberry size={52} /></Spot>
      <Spot x={14} y={8}><Rose size={26} /></Spot>
      <Spot x={86} y={40}><Sparkle size={16} /></Spot>
    </div>
  ),
  'bunny-teatime': () => (
    <div className="scene scene-room">
      <Spot x={40} y={14}><Bunny size={90} /></Spot>
      <Spot x={72} y={12}><Teacup size={48} /></Spot>
      <Spot x={16} y={52}><Bow size={34} /></Spot>
    </div>
  ),
  'bunny-nap': () => (
    <div className="scene scene-night">
      <Spot x={42} y={10}><SleepyBunny size={94} /></Spot>
      <Spot x={82} y={62}><Moon size={48} /></Spot>
      <Spot x={18} y={66}><Sparkle size={14} /></Spot>
      <Spot x={66} y={74}><Sparkle size={10} /></Spot>
    </div>
  ),
  'bunny-balloon': () => (
    <div className="scene scene-meadow">
      <Spot x={44} y={12}><Bunny size={88} /></Spot>
      <Spot x={68} y={34}><Balloon size={44} /></Spot>
      <Spot x={16} y={10}><Rose size={24} /></Spot>
    </div>
  ),
  'bunny-basket': () => (
    <div className="scene scene-meadow">
      <Spot x={36} y={12}><Bunny size={90} /></Spot>
      <Spot x={70} y={8}><Basket size={58} /></Spot>
      <Spot x={88} y={44}><Butterfly size={26} /></Spot>
    </div>
  ),
  'bunny-butterfly': () => (
    <div className="scene scene-meadow">
      <Spot x={44} y={12}><Bunny size={92} /></Spot>
      <Spot x={64} y={64}><Butterfly size={40} /></Spot>
      <Spot x={14} y={10}><Rose size={22} /></Spot>
      <Spot x={84} y={12}><Rose size={26} /></Spot>
    </div>
  ),

  'kitty-portrait': () => (
    <div className="scene scene-room">
      <Spot x={50} y={14}><Kitty size={112} /></Spot>
      <Spot x={16} y={60}><Sparkle size={16} /></Spot>
      <Spot x={84} y={64}><Sparkle size={12} /></Spot>
    </div>
  ),
  'kitty-teatime': () => (
    <div className="scene scene-room">
      <Spot x={42} y={16}><Kitty size={100} /></Spot>
      <Spot x={76} y={12}><Teacup size={50} /></Spot>
    </div>
  ),
  'kitty-cupcake': () => (
    <div className="scene scene-room">
      <Spot x={40} y={16}><Kitty size={98} /></Spot>
      <Spot x={74} y={12}><Cupcake size={50} /></Spot>
      <Spot x={88} y={52}><Sparkle size={14} /></Spot>
    </div>
  ),
  'kitty-yarn': () => (
    <div className="scene scene-room">
      <Spot x={44} y={18}><Kitty size={100} /></Spot>
      <Spot x={74} y={10}><YarnBall size={46} /></Spot>
    </div>
  ),
  'kitty-letter': () => (
    <div className="scene scene-room">
      <Spot x={42} y={16}><Kitty size={100} /></Spot>
      <Spot x={75} y={14}><LoveLetter size={52} /></Spot>
    </div>
  ),
  'kitty-crown': () => (
    <div className="scene scene-meadow">
      <Spot x={50} y={12}><Kitty size={106} /></Spot>
      <Spot x={50} y={62}><FlowerCrown size={82} /></Spot>
      <Spot x={14} y={10}><Rose size={24} /></Spot>
      <Spot x={86} y={10}><Rose size={24} /></Spot>
    </div>
  ),

  'garden-home': () => (
    <div className="scene scene-meadow">
      <Spot x={50} y={8}><CottageHouse className="scene-house" /></Spot>
    </div>
  ),
  'garden-picnic': () => (
    <div className="scene scene-meadow">
      <div className="scene-blanket" />
      <Spot x={32} y={18}><Bunny size={78} /></Spot>
      <Spot x={66} y={18}><Kitty size={86} /></Spot>
      <Spot x={50} y={12}><Cupcake size={36} /></Spot>
    </div>
  ),
  'garden-gate': () => (
    <div className="scene scene-meadow">
      <Spot x={50} y={6}><GardenGate className="scene-gate" onEnter={() => {}} /></Spot>
      <Spot x={16} y={8}><Rose size={26} /></Spot>
      <Spot x={84} y={8}><Rose size={26} /></Spot>
    </div>
  ),
  'garden-watering': () => (
    <div className="scene scene-meadow">
      <Spot x={38} y={12}><Bunny size={88} /></Spot>
      <Spot x={70} y={10}><WateringCan size={56} /></Spot>
      <Spot x={86} y={8}><Rose size={24} /></Spot>
    </div>
  ),
  'garden-fence': () => (
    <div className="scene scene-meadow">
      <div className="scene-fence-wrap"><PicketFence /></div>
      <Spot x={34} y={10}><Bunny size={80} /></Spot>
      <Spot x={66} y={10}><Kitty size={88} /></Spot>
    </div>
  ),
  'garden-goodnight': () => (
    <div className="scene scene-night">
      <Spot x={36} y={10}><SleepyBunny size={88} /></Spot>
      <Spot x={68} y={12}><Kitty size={90} /></Spot>
      <Spot x={86} y={66}><Moon size={44} /></Spot>
      <Spot x={16} y={70}><Sparkle size={13} /></Spot>
      <Spot x={52} y={78}><Sparkle size={10} /></Spot>
    </div>
  ),
}
