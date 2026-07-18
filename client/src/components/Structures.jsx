// Mga bahagi ng bahay at hardin: pinto na bumubukas, bintanang may
// sumisilip na kitty, rose archway, mailbox, at iba pang istruktura.

const OUT = '#c76b84'
const CREAM = '#fffdfa'
const BLUSH = '#f3cdd3'
const ROSE = '#e8a7b4'
const DEEP = '#b95c77'
const INK = '#5f4238'
const SAGE = '#9db38a'
const SAGE_DEEP = '#7a9268'
const GOLD = '#d9b25f'
const WOOD = '#d9a48a'
const WOOD_DEEP = '#c08b70'
const DARK = '#3d2630'

function ArchRose({ x, y, r = 8 }) {
  return (
    <g transform={`translate(${x - r} ${y - r})`}>
      <circle cx={r} cy={r} r={r} fill={ROSE} stroke={DEEP} strokeWidth="1.5" />
      <path
        d={`M${r} ${r} m-${r * 0.55} 0 a${r * 0.55} ${r * 0.55} 0 1 1 ${r} ${r * 0.33} a${r * 0.37} ${r * 0.37} 0 1 0 -${r * 0.66} -${r * 0.33}`}
        fill="none"
        stroke={DEEP}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </g>
  )
}

// Scalloped na gilid ng bubong sa itaas ng screen.
export function RoofTrim({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 1000 74" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="1000" height="34" fill={ROSE} />
      <rect x="0" y="26" width="1000" height="8" fill={DEEP} opacity="0.3" />
      {Array.from({ length: 20 }, (_, i) => i * 50).map((x) => (
        <path key={x} d={`M${x} 32 a25 22 0 0 0 50 0 Z`} fill={BLUSH} stroke={OUT} strokeWidth="2.6" />
      ))}
    </svg>
  )
}

// Nakasabit na wooden sign sa may kadena, gaya ng sa itomdev.
export function HangingSign({ text = 'Hello Bunny Cottage', className = '' }) {
  return (
    <svg className={className} viewBox="0 0 440 170" aria-hidden="true">
      {/* beam */}
      <rect x="60" y="4" width="320" height="26" rx="8" fill={WOOD} stroke={OUT} strokeWidth="3" />
      <path d="M75 12 q60 8 130 4 q80 -5 145 2" fill="none" stroke={WOOD_DEEP} strokeWidth="2.4" opacity="0.6" />
      {/* chains */}
      {[130, 310].map((x) => (
        <g key={x} stroke={OUT} strokeWidth="2.6" fill="none">
          <circle cx={x} cy="38" r="5" />
          <circle cx={x} cy="50" r="5" />
          <circle cx={x} cy="62" r="5" />
        </g>
      ))}
      {/* board */}
      <rect x="70" y="68" width="300" height="86" rx="14" fill={CREAM} stroke={OUT} strokeWidth="3.4" />
      <rect x="80" y="78" width="280" height="66" rx="9" fill="none" stroke={ROSE} strokeWidth="2.4" />
      <text
        x="220"
        y="124"
        textAnchor="middle"
        fontFamily="'Great Vibes', cursive"
        fontSize="38"
        fill={DEEP}
      >
        {text}
      </text>
      <ArchRose x={84} y={72} r={9} />
      <ArchRose x={356} y={72} r={9} />
      <ArchRose x={84} y={150} r={9} />
      <ArchRose x={356} y={150} r={9} />
    </svg>
  )
}

// Dobleng pinto na talagang bumubukas bago ka pumasok.
export function FrontDoor({ open = false, onEnter, className = '' }) {
  return (
    <svg
      className={`front-door ${open ? 'door-open' : ''} ${className}`}
      viewBox="0 0 240 330"
      role="button"
      tabIndex={0}
      aria-label="Open the front door and step into the gallery"
      onClick={onEnter}
      onKeyDown={(e) => e.key === 'Enter' && onEnter(e)}
    >
      {/* stone arch frame */}
      <path
        d="M18 330 V120 a102 96 0 0 1 204 0 V330"
        fill={BLUSH}
        stroke={OUT}
        strokeWidth="4"
      />
      <path
        d="M34 330 V124 a86 82 0 0 1 172 0 V330"
        fill="none"
        stroke={OUT}
        strokeWidth="2"
        opacity="0.4"
      />
      {/* dark hallway behind the doors — nawawala kapag bukas
          para makita ang tunay na pasilyo sa likod */}
      <path
        data-portal="true"
        d="M40 330 V126 a80 78 0 0 1 160 0 V330 Z"
        fill={DARK}
        fillOpacity={open ? 0 : 1}
        style={{ transition: 'fill-opacity 0.3s ease' }}
      />
      {!open && <ellipse cx="120" cy="316" rx="52" ry="10" fill={GOLD} opacity="0.25" />}
      {/* transom rose window */}
      <circle cx="120" cy="92" r="24" fill={CREAM} stroke={OUT} strokeWidth="3" />
      <ArchRose x={120} y={92} r={13} />
      {/* left panel */}
      <g className="door-panel door-panel-left">
        <rect x="40" y="126" width="80" height="204" fill={WOOD} stroke={OUT} strokeWidth="3.4" />
        <rect x="50" y="140" width="60" height="80" rx="8" fill="none" stroke={WOOD_DEEP} strokeWidth="2.6" />
        <rect x="50" y="234" width="60" height="80" rx="8" fill="none" stroke={WOOD_DEEP} strokeWidth="2.6" />
        <path
          d="M80 166 c-4.8 -5.8 -13 -2 -13 4 c0 4.4 5.8 9.2 13 13.6 c7.2 -4.4 13 -9.2 13 -13.6 c0 -6 -8.2 -9.8 -13 -4 Z"
          fill={BLUSH}
          stroke={OUT}
          strokeWidth="2.2"
        />
        <circle cx="106" cy="238" r="6" fill={GOLD} stroke={OUT} strokeWidth="2.2" />
      </g>
      {/* right panel */}
      <g className="door-panel door-panel-right">
        <rect x="120" y="126" width="80" height="204" fill={WOOD} stroke={OUT} strokeWidth="3.4" />
        <rect x="130" y="140" width="60" height="80" rx="8" fill="none" stroke={WOOD_DEEP} strokeWidth="2.6" />
        <rect x="130" y="234" width="60" height="80" rx="8" fill="none" stroke={WOOD_DEEP} strokeWidth="2.6" />
        <path
          d="M160 166 c-4.8 -5.8 -13 -2 -13 4 c0 4.4 5.8 9.2 13 13.6 c7.2 -4.4 13 -9.2 13 -13.6 c0 -6 -8.2 -9.8 -13 -4 Z"
          fill={BLUSH}
          stroke={OUT}
          strokeWidth="2.2"
        />
        <circle cx="134" cy="238" r="6" fill={GOLD} stroke={OUT} strokeWidth="2.2" />
      </g>
      {/* climbing roses on the arch */}
      <path
        d="M14 240 C 6 160, 40 60, 120 34 C 200 60, 234 160, 226 240"
        fill="none"
        stroke={SAGE_DEEP}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {[
        [16, 200, 60],
        [34, 120, 40],
        [74, 56, 15],
        [166, 56, -15],
        [206, 120, -40],
        [224, 200, -60],
      ].map(([x, y, deg]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="10" ry="4.6" fill={SAGE} transform={`rotate(${deg} ${x} ${y})`} />
      ))}
      <ArchRose x={22} y={164} r={9} />
      <ArchRose x={52} y={84} r={10} />
      <ArchRose x={120} y={30} r={11} />
      <ArchRose x={188} y={84} r={10} />
      <ArchRose x={218} y={164} r={9} />
    </svg>
  )
}

// Bintanang may lace curtains at kitty na sumisilip.
export function FrontWindow({ onPeek, className = '' }) {
  return (
    <svg
      className={`front-window ${className}`}
      viewBox="0 0 220 210"
      role="button"
      tabIndex={0}
      aria-label="Peek through the window into the Kitty Room"
      onClick={onPeek}
      onKeyDown={(e) => e.key === 'Enter' && onPeek(e)}
    >
      {/* shutters */}
      <rect x="2" y="14" width="26" height="140" rx="6" fill={ROSE} stroke={OUT} strokeWidth="3" />
      <rect x="192" y="14" width="26" height="140" rx="6" fill={ROSE} stroke={OUT} strokeWidth="3" />
      <path d="M8 34 h14 M8 54 h14 M8 74 h14 M8 94 h14 M8 114 h14 M8 134 h14" stroke={OUT} strokeWidth="2" opacity="0.5" />
      <path d="M198 34 h14 M198 54 h14 M198 74 h14 M198 94 h14 M198 114 h14 M198 134 h14" stroke={OUT} strokeWidth="2" opacity="0.5" />
      {/* frame */}
      <rect x="30" y="6" width="160" height="154" rx="12" fill={BLUSH} stroke={OUT} strokeWidth="3.6" />
      <rect data-portal="true" x="42" y="18" width="136" height="130" rx="7" fill="#fbe9de" stroke={OUT} strokeWidth="2.8" />
      {/* warm room glow */}
      <rect x="44" y="20" width="132" height="126" rx="6" fill={GOLD} opacity="0.14" />
      {/* kitty peeking from the sill */}
      <g>
        <path d="M74 148 L66 122 L94 134 Z" fill={CREAM} stroke={OUT} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M146 148 L154 122 L126 134 Z" fill={CREAM} stroke={OUT} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M75 143 L71 128 L86 134 Z" fill={BLUSH} />
        <path d="M145 143 L149 128 L134 134 Z" fill={BLUSH} />
        <ellipse cx="110" cy="152" rx="42" ry="26" fill={CREAM} stroke={OUT} strokeWidth="2.8" />
        <circle cx="95" cy="148" r="4.6" fill={INK} />
        <circle cx="96.6" cy="146.4" r="1.7" fill="#fff" />
        <circle cx="125" cy="148" r="4.6" fill={INK} />
        <circle cx="126.6" cy="146.4" r="1.7" fill="#fff" />
        <ellipse cx="85" cy="158" rx="6" ry="3.4" fill={ROSE} opacity="0.8" />
        <ellipse cx="135" cy="158" rx="6" ry="3.4" fill={ROSE} opacity="0.8" />
        <ellipse cx="110" cy="156" rx="3.6" ry="2.6" fill={GOLD} stroke={OUT} strokeWidth="1.4" />
        <g transform="translate(138 130) rotate(16)">
          <ellipse cx="-6" cy="0" rx="6" ry="4.4" fill={ROSE} stroke={OUT} strokeWidth="1.8" />
          <ellipse cx="6" cy="0" rx="6" ry="4.4" fill={ROSE} stroke={OUT} strokeWidth="1.8" />
          <circle cx="0" cy="0" r="3" fill={BLUSH} stroke={OUT} strokeWidth="1.8" />
        </g>
      </g>
      {/* lace valance */}
      <path d="M42 18 h136 v10 a17 12 0 0 1 -34 0 a17 12 0 0 1 -34 0 a17 12 0 0 1 -34 0 a17 12 0 0 1 -34 0 Z" fill={CREAM} stroke={OUT} strokeWidth="2" opacity="0.9" />
      {/* pane cross */}
      <path d="M110 28 v120 M42 84 h136" stroke={OUT} strokeWidth="2.4" opacity="0.55" />
      {/* window box */}
      <rect x="34" y="160" width="152" height="22" rx="7" fill={WOOD} stroke={OUT} strokeWidth="3" />
      <ArchRose x={60} y={158} r={9} />
      <ArchRose x={92} y={154} r={10} />
      <ArchRose x={126} y={154} r={10} />
      <ArchRose x={158} y={158} r={9} />
      <ellipse cx="46" cy="158" rx="8" ry="4" fill={SAGE} transform="rotate(-30 46 158)" />
      <ellipse cx="174" cy="158" rx="8" ry="4" fill={SAGE} transform="rotate(30 174 158)" />
    </svg>
  )
}

// Arkong may mga rosas — daanan papunta sa bunny garden.
export function GardenArchway({ onEnter, className = '' }) {
  return (
    <svg
      className={`garden-archway ${className}`}
      viewBox="0 0 240 320"
      role="button"
      tabIndex={0}
      aria-label="Walk through the rose archway into the Bunny Garden"
      onClick={onEnter}
      onKeyDown={(e) => e.key === 'Enter' && onEnter(e)}
    >
      {/* opening in the wall — makikita ang hardin */}
      <path data-portal="true" d="M28 320 V130 a92 88 0 0 1 184 0 V320 Z" fill="#cfe0bd" />
      <path d="M28 320 V130 a92 88 0 0 1 184 0 V320" fill="none" stroke={OUT} strokeWidth="4" />
      {/* glimpse of the garden inside */}
      <ellipse cx="120" cy="320" rx="92" ry="30" fill="#a8bf90" />
      <path d="M60 250 q10 -22 20 0 q-10 6 -20 0 Z" fill={SAGE_DEEP} opacity="0.7" />
      <path d="M160 240 q10 -22 20 0 q-10 6 -20 0 Z" fill={SAGE_DEEP} opacity="0.7" />
      <ArchRose x={70} y={268} r={7} />
      <ArchRose x={170} y={262} r={7} />
      <ArchRose x={120} y={280} r={8} />
      {/* stone path through */}
      {[
        [120, 306, 30, 10],
        [104, 288, 22, 8],
        [136, 284, 22, 8],
        [118, 268, 18, 7],
      ].map(([cx, cy, rx, ry]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} fill="#e5d8c8" stroke="#bfa98f" strokeWidth="2" />
      ))}
      {/* bunny hopping through */}
      <g className="hop" transform="translate(96 196) scale(0.5)">
        <g transform="rotate(-12 40 36)">
          <ellipse cx="40" cy="36" rx="13" ry="30" fill={CREAM} stroke={OUT} strokeWidth="4" />
          <ellipse cx="40" cy="39" rx="6.5" ry="20" fill={BLUSH} />
        </g>
        <path d="M76 12 C94 4 106 16 100 32 C96 44 88 51 79 56 C72 45 70 25 76 12 Z" fill={CREAM} stroke={OUT} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="60" cy="90" r="46" fill={CREAM} stroke={OUT} strokeWidth="4" />
        <circle cx="42" cy="88" r="7" fill={INK} />
        <circle cx="78" cy="88" r="7" fill={INK} />
        <ellipse cx="30" cy="101" rx="8" ry="4.5" fill={ROSE} opacity="0.8" />
        <ellipse cx="90" cy="101" rx="8" ry="4.5" fill={ROSE} opacity="0.8" />
      </g>
      {/* roses over the arch */}
      <path
        d="M20 240 C 12 150, 50 48, 120 26 C 190 48, 228 150, 220 240"
        fill="none"
        stroke={SAGE_DEEP}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {[
        [22, 196, 60],
        [40, 112, 40],
        [78, 50, 15],
        [162, 50, -15],
        [200, 112, -40],
        [218, 196, -60],
      ].map(([x, y, deg]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="10" ry="4.6" fill={SAGE} transform={`rotate(${deg} ${x} ${y})`} />
      ))}
      <ArchRose x={28} y={156} r={9} />
      <ArchRose x={58} y={76} r={10} />
      <ArchRose x={120} y={24} r={12} />
      <ArchRose x={182} y={76} r={10} />
      <ArchRose x={212} y={156} r={9} />
      <ArchRose x={92} y={40} r={7} />
      <ArchRose x={148} y={40} r={7} />
    </svg>
  )
}

// Mailbox na may sulat mula sa keeper.
export function Mailbox({ onOpen, className = '' }) {
  return (
    <svg
      className={`mailbox ${className}`}
      viewBox="0 0 100 160"
      role="button"
      tabIndex={0}
      aria-label="Read the letter in the mailbox"
      onClick={onOpen}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(e)}
    >
      <rect x="42" y="70" width="12" height="86" rx="4" fill={WOOD} stroke={OUT} strokeWidth="2.8" />
      <path d="M14 70 v-26 a34 26 0 0 1 68 0 v26 Z" fill={BLUSH} stroke={OUT} strokeWidth="3.2" />
      <path d="M14 44 a34 26 0 0 1 68 0" fill="none" stroke={OUT} strokeWidth="2" opacity="0.4" />
      <rect x="26" y="46" width="44" height="14" rx="7" fill={CREAM} stroke={OUT} strokeWidth="2.4" />
      {/* heart flag */}
      <path d="M82 34 v-20" stroke={OUT} strokeWidth="3" strokeLinecap="round" />
      <path
        d="M82 12 c-3.4 -4.2 -9.4 -1.4 -9.4 3 c0 3.2 4.2 6.6 9.4 9.8 c5.2 -3.2 9.4 -6.6 9.4 -9.8 c0 -4.4 -6 -7.2 -9.4 -3 Z"
        fill={ROSE}
        stroke={OUT}
        strokeWidth="2.2"
      />
      <ArchRose x={22} y={72} r={6} />
      <ArchRose x={74} y={72} r={6} />
    </svg>
  )
}

// Pinto na sumusunod sa door_open_instant_reveal_demo pattern:
// ang kabilang eksena ay naka-render na sa likod ng butas mula sa
// unang frame, ang panel ay HTML div na umiikot sa bisagra sa loob
// ng parent na may perspective — ang pag-swing mismo ang reveal.
export function ExitDoor({
  onExit,
  label = 'to the garden',
  className = '',
  open = false,
  preview = null,
}) {
  return (
    <div
      className={`exit-door ${open ? 'exit-door-open' : ''} ${className}`}
      role="button"
      tabIndex={0}
      aria-label={`Open the door: ${label}`}
      onClick={onExit}
      onKeyDown={(e) => e.key === 'Enter' && onExit(e)}
    >
      {/* butas ng pintuan; may perspective para sa panel swing */}
      <div className="exit-hole">
        <div className="exit-doorway">
          {preview && <div className="exit-doorway-inner">{preview}</div>}
        </div>
        {/* ang panel — HTML div, hindi svg group, para gumana ang
            tunay na 3D hinge rotation sa lahat ng browser */}
        <div className="exit-panel">
          <svg viewBox="22 32 106 228" preserveAspectRatio="none">
            <path d="M22 260 V84 a53 52 0 0 1 106 0 V260 Z" fill={WOOD} stroke={OUT} strokeWidth="3" />
            <rect x="34" y="100" width="82" height="60" rx="8" fill="none" stroke={WOOD_DEEP} strokeWidth="2.4" />
            <rect x="34" y="172" width="82" height="70" rx="8" fill="none" stroke={WOOD_DEEP} strokeWidth="2.4" />
            <circle cx="112" cy="168" r="5.5" fill={GOLD} stroke={OUT} strokeWidth="2" />
          </svg>
        </div>
      </div>
      {/* frame ring, karatula, at rosas — hindi humaharang ng click */}
      <svg className="exit-door-svg" viewBox="0 0 150 260">
        <path
          d="M10 260 V80 a65 62 0 0 1 130 0 V260 Z M22 260 V84 a53 52 0 0 1 106 0 V260 Z"
          fillRule="evenodd"
          fill={BLUSH}
          stroke={OUT}
          strokeWidth="3.4"
        />
        <path d="M22 260 V84 a53 52 0 0 1 106 0 V260" fill="none" stroke={OUT} strokeWidth="2.4" opacity="0.5" />
        <rect x="30" y="24" width="90" height="30" rx="8" fill={CREAM} stroke={OUT} strokeWidth="2.6" />
        <text x="75" y="45" textAnchor="middle" fontFamily="'Great Vibes', cursive" fontSize="19" fill={DEEP}>
          {label}
        </text>
        <ArchRose x={16} y={78} r={7} />
        <ArchRose x={134} y={78} r={7} />
      </svg>
    </div>
  )
}

// Bintana sa loob ng kwarto na tanaw ang hardin.
export function RoomWindow({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 190" aria-hidden="true">
      <rect x="6" y="6" width="188" height="156" rx="14" fill={BLUSH} stroke={OUT} strokeWidth="3.4" />
      <rect x="18" y="18" width="164" height="132" rx="8" fill="#dcebc9" stroke={OUT} strokeWidth="2.6" />
      {/* garden view */}
      <ellipse cx="100" cy="150" rx="86" ry="26" fill="#b3c79b" />
      <circle cx="48" cy="52" r="14" fill="#f7e9b8" stroke={GOLD} strokeWidth="2" />
      <path d="M132 122 q9 -20 18 0 q-9 6 -18 0 Z" fill={SAGE_DEEP} opacity="0.8" />
      <ArchRose x={58} y={126} r={7} />
      <ArchRose x={96} y={132} r={6} />
      <ArchRose x={160} y={128} r={7} />
      {/* panes */}
      <path d="M100 18 v132 M18 84 h164" stroke={OUT} strokeWidth="2.4" opacity="0.6" />
      {/* lace curtains */}
      <path d="M18 18 h164 v12 a20.5 14 0 0 1 -41 0 a20.5 14 0 0 1 -41 0 a20.5 14 0 0 1 -41 0 a20.5 14 0 0 1 -41 0 Z" fill={CREAM} stroke={OUT} strokeWidth="2" opacity="0.95" />
      <path d="M22 20 C 30 70, 30 120, 20 148 L18 148 V20 Z" fill={CREAM} opacity="0.85" />
      <path d="M178 20 C 170 70, 170 120, 180 148 L182 148 V20 Z" fill={CREAM} opacity="0.85" />
      {/* sill */}
      <rect x="0" y="162" width="200" height="16" rx="6" fill={WOOD} stroke={OUT} strokeWidth="2.8" />
    </svg>
  )
}

// Munting puno na may mga rosas para sa labas.
export function RoseTree({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 220 340" aria-hidden="true">
      <path
        d="M100 340 C 104 260 96 210 88 178 M110 340 C 116 250 122 214 128 182 M104 250 C 90 230 76 220 62 214 M118 240 C 134 222 148 214 160 210"
        fill="none"
        stroke={WOOD_DEEP}
        strokeWidth="14"
        strokeLinecap="round"
      />
      <circle cx="66" cy="150" r="58" fill={SAGE} stroke={SAGE_DEEP} strokeWidth="3.4" />
      <circle cx="150" cy="130" r="66" fill={SAGE} stroke={SAGE_DEEP} strokeWidth="3.4" />
      <circle cx="106" cy="82" r="52" fill={SAGE} stroke={SAGE_DEEP} strokeWidth="3.4" />
      <ArchRose x={62} y={132} r={10} />
      <ArchRose x={98} y={168} r={9} />
      <ArchRose x={140} y={104} r={11} />
      <ArchRose x={172} y={148} r={9} />
      <ArchRose x={104} y={58} r={10} />
      <ArchRose x={132} y={158} r={7} />
      <ArchRose x={76} y={92} r={8} />
    </svg>
  )
}
