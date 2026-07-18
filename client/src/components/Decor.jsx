// Hand-drawn vintage decorations: chibi mascots, lace, roses, ribbons, and garden bits.
// Palette is muted — dusty rose outlines, cream fills, sage leaves.

const OUT = '#c76b84'
const CREAM = '#fffdfa'
const BLUSH = '#f3cdd3'
const ROSE = '#e8a7b4'
const DEEP = '#b95c77'
const INK = '#5f4238'
const SAGE = '#9db38a'
const SAGE_DEEP = '#7a9268'
const GOLD = '#d9b25f'

export function Bunny({ size = 110, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 1.18}
      viewBox="0 0 120 142"
      role="img"
      aria-label="a cute chibi bunny with a ribbon"
    >
      {/* upright ear */}
      <g transform="rotate(-14 40 36)">
        <ellipse cx="40" cy="36" rx="13.5" ry="31" fill={CREAM} stroke={OUT} strokeWidth="3" />
        <ellipse cx="40" cy="39" rx="6.5" ry="21" fill={BLUSH} />
      </g>
      {/* floppy ear */}
      <path
        d="M76 10 C95 2 108 14 102 31 C97 44 89 52 79 57 C72 45 70 24 76 10 Z"
        fill={CREAM}
        stroke={OUT}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M81 19 C91 15 98 22 94 33 C91 40 86 45 81 48 C77 39 77 27 81 19 Z"
        fill={BLUSH}
      />
      {/* head */}
      <circle cx="60" cy="90" r="46" fill={CREAM} stroke={OUT} strokeWidth="3" />
      {/* eyes — big and shiny */}
      <circle cx="42" cy="88" r="7" fill={INK} />
      <circle cx="44.5" cy="85.5" r="2.6" fill="#fff" />
      <circle cx="40" cy="90.5" r="1.2" fill="#fff" />
      <circle cx="78" cy="88" r="7" fill={INK} />
      <circle cx="80.5" cy="85.5" r="2.6" fill="#fff" />
      <circle cx="76" cy="90.5" r="1.2" fill="#fff" />
      {/* lashes */}
      <path d="M34 82 q3 -3 6 -3 M86 79 q-3 -3 -6 -3" stroke={INK} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* blush */}
      <ellipse cx="30" cy="101" rx="8" ry="4.5" fill={ROSE} opacity="0.75" />
      <ellipse cx="90" cy="101" rx="8" ry="4.5" fill={ROSE} opacity="0.75" />
      {/* nose + mouth */}
      <path d="M57 96 q3 -2.5 6 0 q-1.5 3 -3 3 q-1.5 0 -3 -3 Z" fill={DEEP} />
      <path d="M60 99 v3.5 M60 102.5 q-3.5 4 -7 1 M60 102.5 q3.5 4 7 1" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* whisker freckles */}
      <g fill={OUT} opacity="0.8">
        <circle cx="26" cy="92" r="1.1" />
        <circle cx="22" cy="96.5" r="1.1" />
        <circle cx="94" cy="92" r="1.1" />
        <circle cx="98" cy="96.5" r="1.1" />
      </g>
      {/* neck ribbon */}
      <g transform="translate(60 132)">
        <ellipse cx="-11" cy="0" rx="10" ry="7" fill={ROSE} stroke={OUT} strokeWidth="2.4" />
        <ellipse cx="11" cy="0" rx="10" ry="7" fill={ROSE} stroke={OUT} strokeWidth="2.4" />
        <circle cx="0" cy="0" r="4.5" fill={BLUSH} stroke={OUT} strokeWidth="2.4" />
      </g>
    </svg>
  )
}

export function Kitty({ size = 120, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 0.92}
      viewBox="0 0 150 138"
      role="img"
      aria-label="a cute chibi kitty with a rose bow"
    >
      {/* ears */}
      <path d="M26 42 L14 10 L52 24 Z" fill={CREAM} stroke={OUT} strokeWidth="3" strokeLinejoin="round" />
      <path d="M124 42 L136 10 L98 24 Z" fill={CREAM} stroke={OUT} strokeWidth="3" strokeLinejoin="round" />
      <path d="M27 34 L21 18 L40 25 Z" fill={BLUSH} />
      <path d="M123 34 L129 18 L110 25 Z" fill={BLUSH} />
      {/* head — wide and round */}
      <ellipse cx="75" cy="82" rx="64" ry="50" fill={CREAM} stroke={OUT} strokeWidth="3" />
      {/* bow on the ear */}
      <g transform="translate(118 30) rotate(18)">
        <path d="M-2 0 C-10 -10 -24 -10 -26 -1 C-27 7 -12 9 -2 4 Z" fill={ROSE} stroke={OUT} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M2 0 C10 -10 24 -10 26 -1 C27 7 12 9 2 4 Z" fill={ROSE} stroke={OUT} strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="0" cy="1" r="5.5" fill={BLUSH} stroke={OUT} strokeWidth="2.4" />
      </g>
      {/* eyes */}
      <circle cx="52" cy="82" r="6.5" fill={INK} />
      <circle cx="54.5" cy="79.5" r="2.4" fill="#fff" />
      <circle cx="98" cy="82" r="6.5" fill={INK} />
      <circle cx="100.5" cy="79.5" r="2.4" fill="#fff" />
      {/* blush */}
      <ellipse cx="38" cy="96" rx="8.5" ry="4.5" fill={ROSE} opacity="0.75" />
      <ellipse cx="112" cy="96" rx="8.5" ry="4.5" fill={ROSE} opacity="0.75" />
      {/* nose + smile */}
      <ellipse cx="75" cy="92" rx="5" ry="3.6" fill={GOLD} stroke={OUT} strokeWidth="1.6" />
      <path d="M75 96 q-4 5 -9 2 M75 96 q4 5 9 2" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* whiskers */}
      <g stroke={OUT} strokeWidth="2" strokeLinecap="round">
        <path d="M8 78 L28 82" />
        <path d="M6 90 L27 90" />
        <path d="M10 102 L29 97" />
        <path d="M142 78 L122 82" />
        <path d="M144 90 L123 90" />
        <path d="M140 102 L121 97" />
      </g>
    </svg>
  )
}

export function Bow({ size = 44, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 0.72} viewBox="0 0 44 32" aria-hidden="true">
      <path d="M18 12 C8 2 -4 4 1 14 C4 21 12 21 18 17 Z" fill={ROSE} stroke={OUT} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M26 12 C36 2 48 4 43 14 C40 21 32 21 26 17 Z" fill={ROSE} stroke={OUT} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M19 18 C16 24 14 28 10 31 M25 18 C28 24 30 28 34 31" stroke={OUT} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <circle cx="22" cy="14.5" r="5" fill={BLUSH} stroke={OUT} strokeWidth="2.2" />
    </svg>
  )
}

export function Rose({ size = 26, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <circle cx="13" cy="13" r="9" fill={ROSE} stroke={DEEP} strokeWidth="1.6" />
      <path
        d="M13 13 m-5 0 a5 5 0 1 1 9 3 a3.4 3.4 0 1 0 -6 -3 a1.8 1.8 0 1 1 3 1"
        fill="none"
        stroke={DEEP}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <ellipse cx="4" cy="17" rx="4" ry="2.2" fill={SAGE} transform="rotate(-30 4 17)" />
      <ellipse cx="22" cy="17" rx="4" ry="2.2" fill={SAGE} transform="rotate(30 22 17)" />
    </svg>
  )
}

export function RoseVine({ className = '' }) {
  const roses = [90, 260, 430, 600, 770, 910]
  return (
    <svg className={className} viewBox="0 0 1000 44" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path
        d="M0 24 C 80 6, 170 42, 250 24 S 420 6, 500 24 S 670 42, 750 24 S 920 6, 1000 24"
        fill="none"
        stroke={SAGE_DEEP}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {[45, 180, 340, 520, 690, 850, 960].map((x, i) => (
        <ellipse
          key={x}
          cx={x}
          cy={i % 2 ? 16 : 31}
          rx="9"
          ry="4.5"
          fill={SAGE}
          transform={`rotate(${i % 2 ? -28 : 28} ${x} ${i % 2 ? 16 : 31})`}
        />
      ))}
      {roses.map((x, i) => (
        <g key={x} transform={`translate(${x - 11} ${(i % 2 ? 26 : 10) - 11})`}>
          <circle cx="11" cy="11" r="8" fill={ROSE} stroke={DEEP} strokeWidth="1.5" />
          <path
            d="M11 11 m-4.4 0 a4.4 4.4 0 1 1 8 2.6 a3 3 0 1 0 -5.3 -2.6"
            fill="none"
            stroke={DEEP}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  )
}

export function Curtain({ className = '' }) {
  const swags = [0, 200, 400, 600, 800]
  return (
    <svg className={className} viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="1000" height="26" fill={ROSE} />
      <rect x="0" y="20" width="1000" height="8" fill={DEEP} opacity="0.35" />
      {swags.map((x) => (
        <g key={x}>
          <path
            d={`M${x} 18 C${x + 35} 92 ${x + 165} 92 ${x + 200} 18 L${x + 200} 0 L${x} 0 Z`}
            fill={BLUSH}
            stroke={OUT}
            strokeWidth="2.5"
          />
          <path
            d={`M${x + 30} 22 C${x + 55} 68 ${x + 85} 74 ${x + 100} 75 M${x + 170} 22 C${x + 145} 68 ${x + 115} 74 ${x + 100} 75`}
            fill="none"
            stroke={OUT}
            strokeWidth="1.6"
            opacity="0.55"
          />
        </g>
      ))}
      {swags.slice(1).map((x) => (
        <g key={`rosette-${x}`} transform={`translate(${x} 22)`}>
          <circle r="11" fill={ROSE} stroke={OUT} strokeWidth="2" />
          <path
            d="M0 0 m-5 0 a5 5 0 1 1 9 3 a3.4 3.4 0 1 0 -6 -3"
            fill="none"
            stroke={DEEP}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* side tails */}
      <path d="M0 18 C14 60 16 92 6 120 L0 120 Z" fill={BLUSH} stroke={OUT} strokeWidth="2.5" />
      <path d="M1000 18 C986 60 984 92 994 120 L1000 120 Z" fill={BLUSH} stroke={OUT} strokeWidth="2.5" />
    </svg>
  )
}

export function PicketFence({ className = '' }) {
  const pickets = Array.from({ length: 24 }, (_, i) => i * 42 + 6)
  return (
    <svg className={className} viewBox="0 0 1000 74" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {pickets.map((x) => (
        <path
          key={x}
          d={`M${x} 74 V26 L${x + 13} 12 L${x + 26} 26 V74 Z`}
          fill={CREAM}
          stroke={OUT}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      ))}
      <rect x="0" y="34" width="1000" height="8" rx="4" fill={BLUSH} stroke={OUT} strokeWidth="1.8" />
      <rect x="0" y="56" width="1000" height="8" rx="4" fill={BLUSH} stroke={OUT} strokeWidth="1.8" />
      {/* climbing vine along the top */}
      <path
        d="M0 22 C 90 4, 200 34, 300 18 S 500 2, 620 20 S 850 34, 1000 14"
        fill="none"
        stroke={SAGE_DEEP}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {[70, 190, 330, 460, 590, 720, 850, 950].map((x, i) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy={i % 2 ? 12 : 24}
            rx="8"
            ry="4"
            fill={SAGE}
            transform={`rotate(${i % 2 ? -30 : 30} ${x} ${i % 2 ? 12 : 24})`}
          />
          <circle cx={x + 26} cy={i % 2 ? 22 : 12} r="4.5" fill={ROSE} stroke={DEEP} strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  )
}

export function Sparkle({ size = 16, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 0 L12.2 7.8 L20 10 L12.2 12.2 L10 20 L7.8 12.2 L0 10 L7.8 7.8 Z" fill={GOLD} />
    </svg>
  )
}

export function Strawberry({ size = 30, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 34 34" aria-hidden="true">
      <path
        d="M17 31 C8 26 5 19 6 13 C7 9 12 8 17 10 C22 8 27 9 28 13 C29 19 26 26 17 31 Z"
        fill={ROSE}
        stroke={DEEP}
        strokeWidth="2"
      />
      <path
        d="M17 10 C15 6 13 5 10 4 C14 3 16 4 17 6 C18 4 20 3 24 4 C21 5 19 6 17 10 Z"
        fill={SAGE}
        stroke={SAGE_DEEP}
        strokeWidth="1.5"
      />
      {[
        [12, 16],
        [17, 15],
        [22, 16],
        [14, 22],
        [20, 22],
        [17, 27],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill={CREAM} />
      ))}
    </svg>
  )
}

export function Teacup({ size = 30, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 36 34" aria-hidden="true">
      <path d="M4 12 h22 v7 a11 9 0 0 1 -22 0 Z" fill={CREAM} stroke={OUT} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M26 14 c6 -1 8 3 5 6 c-2 2 -4 2 -6 1" fill="none" stroke={OUT} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="15" cy="12" rx="11" ry="3" fill={BLUSH} stroke={OUT} strokeWidth="1.8" />
      <path d="M11 7 q1.5 -2.5 0 -5 M19 7 q1.5 -2.5 0 -5" stroke={OUT} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.7" />
      <ellipse cx="15" cy="31" rx="12" ry="2.4" fill="none" stroke={OUT} strokeWidth="1.8" />
      <circle cx="12" cy="17" r="2.2" fill={ROSE} />
      <circle cx="18" cy="19" r="1.6" fill={ROSE} opacity="0.8" />
    </svg>
  )
}

export function Rosette({ size = 34, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 1.35} viewBox="0 0 34 46" aria-hidden="true">
      <path d="M12 26 L9 44 L17 38 L25 44 L22 26 Z" fill={ROSE} stroke={DEEP} strokeWidth="1.8" strokeLinejoin="round" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="17"
          cy="6.5"
          rx="4.6"
          ry="6.5"
          fill={BLUSH}
          stroke={DEEP}
          strokeWidth="1.2"
          transform={`rotate(${deg} 17 16)`}
        />
      ))}
      <circle cx="17" cy="16" r="6.5" fill={GOLD} stroke={DEEP} strokeWidth="1.6" />
    </svg>
  )
}

export function Petal({ size = 14, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 1.4} viewBox="0 0 12 17" aria-hidden="true">
      <path d="M6 0 C10.5 4.5 10.5 11 6 16.5 C1.5 11 1.5 4.5 6 0 Z" fill={ROSE} opacity="0.85" />
    </svg>
  )
}

export const projectIcons = {
  strawberry: Strawberry,
  bunny: (props) => <Bunny size={34} {...props} />,
  bow: (props) => <Bow size={36} {...props} />,
  teacup: Teacup,
}
