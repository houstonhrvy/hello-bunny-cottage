// Hand-drawn cartoon decorations: chibi mascots, the cottage itself,
// vines, roses, and every little prop used sa mga artwork scenes.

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

/* ── Mascots ────────────────────────────────────── */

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
      <g transform="rotate(-14 40 36)">
        <ellipse cx="40" cy="36" rx="13.5" ry="31" fill={CREAM} stroke={OUT} strokeWidth="3.5" />
        <ellipse cx="40" cy="39" rx="6.5" ry="21" fill={BLUSH} />
      </g>
      <path
        d="M76 10 C95 2 108 14 102 31 C97 44 89 52 79 57 C72 45 70 24 76 10 Z"
        fill={CREAM}
        stroke={OUT}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M81 19 C91 15 98 22 94 33 C91 40 86 45 81 48 C77 39 77 27 81 19 Z" fill={BLUSH} />
      <circle cx="60" cy="90" r="46" fill={CREAM} stroke={OUT} strokeWidth="3.5" />
      <circle cx="42" cy="88" r="7.5" fill={INK} />
      <circle cx="44.5" cy="85.5" r="2.8" fill="#fff" />
      <circle cx="40" cy="90.5" r="1.3" fill="#fff" />
      <circle cx="78" cy="88" r="7.5" fill={INK} />
      <circle cx="80.5" cy="85.5" r="2.8" fill="#fff" />
      <circle cx="76" cy="90.5" r="1.3" fill="#fff" />
      <path d="M34 82 q3 -3 6 -3 M86 79 q-3 -3 -6 -3" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <ellipse cx="30" cy="101" rx="8.5" ry="5" fill={ROSE} opacity="0.8" />
      <ellipse cx="90" cy="101" rx="8.5" ry="5" fill={ROSE} opacity="0.8" />
      <path d="M57 96 q3 -2.5 6 0 q-1.5 3 -3 3 q-1.5 0 -3 -3 Z" fill={DEEP} />
      <path d="M60 99 v3.5 M60 102.5 q-3.5 4 -7 1 M60 102.5 q3.5 4 7 1" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <g fill={OUT} opacity="0.8">
        <circle cx="26" cy="92" r="1.2" />
        <circle cx="22" cy="96.5" r="1.2" />
        <circle cx="94" cy="92" r="1.2" />
        <circle cx="98" cy="96.5" r="1.2" />
      </g>
      <g transform="translate(60 132)">
        <ellipse cx="-11" cy="0" rx="10" ry="7" fill={ROSE} stroke={OUT} strokeWidth="2.6" />
        <ellipse cx="11" cy="0" rx="10" ry="7" fill={ROSE} stroke={OUT} strokeWidth="2.6" />
        <circle cx="0" cy="0" r="4.5" fill={BLUSH} stroke={OUT} strokeWidth="2.6" />
      </g>
    </svg>
  )
}

export function SleepyBunny({ size = 110, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 1.18}
      viewBox="0 0 120 142"
      role="img"
      aria-label="a sleeping chibi bunny"
    >
      <g transform="rotate(-20 40 40)">
        <ellipse cx="40" cy="40" rx="13.5" ry="31" fill={CREAM} stroke={OUT} strokeWidth="3.5" />
        <ellipse cx="40" cy="43" rx="6.5" ry="21" fill={BLUSH} />
      </g>
      <path
        d="M76 14 C95 6 108 18 102 35 C97 48 89 56 79 61 C72 49 70 28 76 14 Z"
        fill={CREAM}
        stroke={OUT}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M81 23 C91 19 98 26 94 37 C91 44 86 49 81 52 C77 43 77 31 81 23 Z" fill={BLUSH} />
      <circle cx="60" cy="92" r="46" fill={CREAM} stroke={OUT} strokeWidth="3.5" />
      {/* closed dreamy eyes */}
      <path d="M34 90 q8 7 16 0 M70 90 q8 7 16 0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <ellipse cx="30" cy="103" rx="8.5" ry="5" fill={ROSE} opacity="0.8" />
      <ellipse cx="90" cy="103" rx="8.5" ry="5" fill={ROSE} opacity="0.8" />
      <path d="M57 98 q3 -2.5 6 0 q-1.5 3 -3 3 q-1.5 0 -3 -3 Z" fill={DEEP} />
      <path d="M60 101 v3 M60 104 q-3 3.5 -6 1" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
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
      <path d="M26 42 L14 10 L52 24 Z" fill={CREAM} stroke={OUT} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M124 42 L136 10 L98 24 Z" fill={CREAM} stroke={OUT} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M27 34 L21 18 L40 25 Z" fill={BLUSH} />
      <path d="M123 34 L129 18 L110 25 Z" fill={BLUSH} />
      <ellipse cx="75" cy="82" rx="64" ry="50" fill={CREAM} stroke={OUT} strokeWidth="3.5" />
      <g transform="translate(118 30) rotate(18)">
        <path d="M-2 0 C-10 -10 -24 -10 -26 -1 C-27 7 -12 9 -2 4 Z" fill={ROSE} stroke={OUT} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M2 0 C10 -10 24 -10 26 -1 C27 7 12 9 2 4 Z" fill={ROSE} stroke={OUT} strokeWidth="2.6" strokeLinejoin="round" />
        <circle cx="0" cy="1" r="5.5" fill={BLUSH} stroke={OUT} strokeWidth="2.6" />
      </g>
      <circle cx="52" cy="82" r="7" fill={INK} />
      <circle cx="54.5" cy="79.5" r="2.6" fill="#fff" />
      <circle cx="98" cy="82" r="7" fill={INK} />
      <circle cx="100.5" cy="79.5" r="2.6" fill="#fff" />
      <ellipse cx="38" cy="96" rx="9" ry="5" fill={ROSE} opacity="0.8" />
      <ellipse cx="112" cy="96" rx="9" ry="5" fill={ROSE} opacity="0.8" />
      <ellipse cx="75" cy="92" rx="5" ry="3.6" fill={GOLD} stroke={OUT} strokeWidth="1.8" />
      <path d="M75 96 q-4 5 -9 2 M75 96 q4 5 9 2" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      <g stroke={OUT} strokeWidth="2.2" strokeLinecap="round">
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

/* ── Ribbons, roses, vines ──────────────────────── */

export function Bow({ size = 44, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 0.72} viewBox="0 0 44 32" aria-hidden="true">
      <path d="M18 12 C8 2 -4 4 1 14 C4 21 12 21 18 17 Z" fill={ROSE} stroke={OUT} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M26 12 C36 2 48 4 43 14 C40 21 32 21 26 17 Z" fill={ROSE} stroke={OUT} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M19 18 C16 24 14 28 10 31 M25 18 C28 24 30 28 34 31" stroke={OUT} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <circle cx="22" cy="14.5" r="5" fill={BLUSH} stroke={OUT} strokeWidth="2.4" />
    </svg>
  )
}

export function Rose({ size = 26, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <circle cx="13" cy="13" r="9" fill={ROSE} stroke={DEEP} strokeWidth="1.8" />
      <path
        d="M13 13 m-5 0 a5 5 0 1 1 9 3 a3.4 3.4 0 1 0 -6 -3 a1.8 1.8 0 1 1 3 1"
        fill="none"
        stroke={DEEP}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="4" cy="17" rx="4" ry="2.2" fill={SAGE} transform="rotate(-30 4 17)" />
      <ellipse cx="22" cy="17" rx="4" ry="2.2" fill={SAGE} transform="rotate(30 22 17)" />
    </svg>
  )
}

function VineRose({ x, y, r = 8 }) {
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

// Vine na may lalim: makapal na stem na may anino, dalawang patong
// na dahon (madilim sa ilalim, maliwanag sa ibabaw), at mga
// nakabiting usbong — hindi flat na drawing.
export function RoseVine({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 1000 60" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* anino ng buong vine sa pader */}
      <path
        d="M0 32 C 80 12, 170 52, 250 32 S 420 12, 500 32 S 670 52, 750 32 S 920 12, 1000 32"
        fill="none"
        stroke="rgba(95, 66, 56, 0.28)"
        strokeWidth="5"
        strokeLinecap="round"
        transform="translate(3 6)"
      />
      {/* madilim na dahon sa ilalim */}
      {[55, 150, 235, 330, 410, 500, 580, 665, 750, 840, 925].map((x, i) => (
        <ellipse
          key={`u-${x}`}
          cx={x}
          cy={i % 2 ? 26 : 40}
          rx="10.5"
          ry="5.2"
          fill="#66794f"
          transform={`rotate(${i % 2 ? -34 : 34} ${x} ${i % 2 ? 26 : 40})`}
        />
      ))}
      {/* pangunahing stem, may kapal na nagbabago */}
      <path
        d="M0 32 C 80 12, 170 52, 250 32 S 420 12, 500 32 S 670 52, 750 32 S 920 12, 1000 32"
        fill="none"
        stroke={SAGE_DEEP}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M0 32 C 80 12, 170 52, 250 32 S 420 12, 500 32"
        fill="none"
        stroke="#8ea877"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* maliwanag na dahon sa ibabaw na may gitnang ugat */}
      {[30, 130, 210, 300, 380, 465, 545, 640, 725, 815, 900, 975].map((x, i) => (
        <g key={x} transform={`rotate(${i % 2 ? -28 : 28} ${x} ${i % 2 ? 23 : 40})`}>
          <ellipse cx={x} cy={i % 2 ? 23 : 40} rx="9.5" ry="4.8" fill={SAGE} stroke={SAGE_DEEP} strokeWidth="1" />
          <path d={`M${x - 7} ${i % 2 ? 23 : 40} h14`} stroke="#c3d4b2" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      ))}
      {/* mga nakabiting usbong */}
      {[200, 470, 730, 955].map((x) => (
        <g key={`bud-${x}`}>
          <path d={`M${x} 34 q2 8 0 14`} stroke={SAGE_DEEP} strokeWidth="1.6" fill="none" />
          <ellipse cx={x} cy={52} rx="4" ry="5.5" fill={ROSE} stroke={DEEP} strokeWidth="1.4" />
          <path d={`M${x - 3} 48 q3 -3 6 0`} stroke={SAGE_DEEP} strokeWidth="1.4" fill="none" />
        </g>
      ))}
      {[90, 260, 430, 600, 770, 940].map((x, i) => (
        <VineRose key={x} x={x} y={i % 2 ? 36 : 20} r={9.5} />
      ))}
      {[170, 345, 515, 690, 860].map((x, i) => (
        <VineRose key={x} x={x} y={i % 2 ? 20 : 38} r={6} />
      ))}
    </svg>
  )
}

// Nakabiting vine tendril — bumababa mula sa itaas na may
// pahilis na dahon at rosas sa dulo.
export function HangingVine({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 70 240" aria-hidden="true">
      <path
        d="M38 0 C 30 40 46 70 36 110 C 28 145 44 175 34 215"
        fill="none"
        stroke="rgba(95,66,56,0.25)"
        strokeWidth="5"
        transform="translate(3 5)"
      />
      <path
        d="M38 0 C 30 40 46 70 36 110 C 28 145 44 175 34 215"
        fill="none"
        stroke={SAGE_DEEP}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {[
        [30, 34, -40],
        [46, 62, 35],
        [28, 96, -42],
        [44, 130, 36],
        [27, 162, -40],
        [43, 190, 34],
      ].map(([x, y, deg]) => (
        <g key={`${x}-${y}`} transform={`rotate(${deg} ${x} ${y})`}>
          <ellipse cx={x} cy={y + 2} rx="10" ry="4.6" fill="#66794f" />
          <ellipse cx={x} cy={y} rx="10" ry="4.6" fill={SAGE} stroke={SAGE_DEEP} strokeWidth="1" />
        </g>
      ))}
      <VineRose x={40} y={80} r={7} />
      <VineRose x={30} y={145} r={6} />
      <VineRose x={34} y={222} r={9} />
    </svg>
  )
}

// Kuneho na tumatakbo (side profile, naka-gallop).
export function RunningBunny({ size = 90, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 0.62}
      viewBox="0 0 120 74"
      role="img"
      aria-label="a running bunny"
    >
      {/* hulihang binti — nakaunat palikod */}
      <path d="M28 52 C 14 56 6 64 2 70" stroke={OUT} strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M28 52 C 14 56 6 64 2 70" stroke={CREAM} strokeWidth="5.5" strokeLinecap="round" fill="none" />
      {/* katawan */}
      <ellipse cx="52" cy="44" rx="30" ry="20" fill={CREAM} stroke={OUT} strokeWidth="3" />
      {/* buntot */}
      <circle cx="22" cy="36" r="7.5" fill="#fff" stroke={OUT} strokeWidth="2.6" />
      {/* unahang binti — nakaunat paharap */}
      <path d="M74 56 C 88 60 98 62 108 60" stroke={OUT} strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M74 56 C 88 60 98 62 108 60" stroke={CREAM} strokeWidth="5.5" strokeLinecap="round" fill="none" />
      {/* ulo */}
      <circle cx="88" cy="28" r="17" fill={CREAM} stroke={OUT} strokeWidth="3" />
      {/* tengang nakahilig palikod habang tumatakbo */}
      <path d="M80 14 C 66 4 52 2 42 6 C 52 12 64 16 76 20 Z" fill={CREAM} stroke={OUT} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M78 15 C 68 9 58 7 51 8 C 58 12 68 15 75 18 Z" fill={BLUSH} />
      <path d="M84 10 C 74 -2 60 -6 50 -4 C 58 4 70 9 80 15 Z" fill={CREAM} stroke={OUT} strokeWidth="2.6" strokeLinejoin="round" />
      {/* mukha */}
      <circle cx="94" cy="26" r="3.4" fill={INK} />
      <circle cx="95.4" cy="24.8" r="1.2" fill="#fff" />
      <ellipse cx="88" cy="34" rx="4.6" ry="2.8" fill={ROSE} opacity="0.8" />
      <path d="M102 30 q2 -2 3.4 -1" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <ellipse cx="104" cy="27" rx="2" ry="1.5" fill={DEEP} />
    </svg>
  )
}

// Malambot na ulap para sa langit.
export function Cloud({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 180 70" aria-hidden="true">
      <ellipse cx="55" cy="45" rx="42" ry="22" fill="#fffdfa" opacity="0.95" />
      <ellipse cx="100" cy="34" rx="38" ry="24" fill="#fffdfa" opacity="0.95" />
      <ellipse cx="138" cy="48" rx="34" ry="18" fill="#fffdfa" opacity="0.95" />
      <ellipse cx="90" cy="52" rx="60" ry="16" fill="#fffdfa" />
    </svg>
  )
}

// Munting puting daisy sa damuhan.
export function Daisy({ size = 26, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 1.3} viewBox="0 0 26 34" aria-hidden="true">
      <path d="M13 34 V16" stroke={SAGE_DEEP} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="8" cy="26" rx="5" ry="2.4" fill={SAGE} transform="rotate(-30 8 26)" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="13"
          cy="5"
          rx="3.4"
          ry="5.5"
          fill="#fffdfa"
          stroke="#e3d2c0"
          strokeWidth="1"
          transform={`rotate(${deg} 13 11)`}
        />
      ))}
      <circle cx="13" cy="11" r="3.6" fill={GOLD} stroke="#b8933f" strokeWidth="1.2" />
    </svg>
  )
}

// Malagong bush na may mga rosas — pampuno ng hardin.
export function FlowerBush({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 170 100" aria-hidden="true">
      <ellipse cx="50" cy="70" rx="46" ry="30" fill="#7d9367" />
      <ellipse cx="120" cy="72" rx="46" ry="28" fill="#7d9367" />
      <ellipse cx="46" cy="62" rx="42" ry="28" fill={SAGE} stroke={SAGE_DEEP} strokeWidth="2.6" />
      <ellipse cx="118" cy="64" rx="44" ry="27" fill={SAGE} stroke={SAGE_DEEP} strokeWidth="2.6" />
      <ellipse cx="84" cy="48" rx="38" ry="26" fill="#b0c49b" stroke={SAGE_DEEP} strokeWidth="2.6" />
      {[
        [40, 52, 9],
        [84, 34, 10],
        [126, 54, 9],
        [62, 68, 7],
        [106, 70, 7],
        [22, 68, 6.5],
        [150, 70, 6.5],
      ].map(([x, y, r]) => (
        <g key={`${x}-${y}`} transform={`translate(${x - r} ${y - r}) scale(${r / 12})`}>
          <circle cx="12" cy="12" r="11" fill={ROSE} stroke={DEEP} strokeWidth="2" />
          <path d="M12 12 m-6 0 a6 6 0 1 1 11 3.6 a4 4 0 1 0 -7.3 -3.6" fill="none" stroke={DEEP} strokeWidth="1.7" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="70" cy="52" r="2" fill="#fffdfa" opacity="0.8" />
      <circle cx="100" cy="46" r="2" fill="#fffdfa" opacity="0.8" />
    </svg>
  )
}

// "Mona Bunny" — ang tanyag na pose, pero cute at kawaii:
// malaking ulo, kumikinang na mga mata, blush, at rosas sa kamay.
export function MonaBunny({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 150 190" aria-hidden="true">
      <defs>
        <linearGradient id="mlSky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbe3c9" />
          <stop offset="55%" stopColor="#f3cfa4" />
          <stop offset="100%" stopColor="#e3b385" />
        </linearGradient>
      </defs>
      {/* mainit at malambot na renaissance na background */}
      <rect x="0" y="0" width="150" height="190" fill="url(#mlSky2)" />
      {/* malalayong burol at ilog */}
      <path d="M0 96 C 24 86 46 92 70 86 L70 190 L0 190 Z" fill="#c9b98a" opacity="0.8" />
      <path d="M80 92 C 104 82 128 88 150 80 L150 190 L80 190 Z" fill="#c9b98a" opacity="0.8" />
      <path d="M0 122 C 30 112 60 118 150 106 L150 190 L0 190 Z" fill="#b3c093" opacity="0.85" />
      <path
        d="M116 108 C 108 122 122 132 112 146 C 106 156 116 164 112 176"
        fill="none"
        stroke="#a9c4c9"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* malalambot na ulap */}
      <ellipse cx="28" cy="34" rx="16" ry="7" fill="#fdf4e6" opacity="0.9" />
      <ellipse cx="120" cy="26" rx="14" ry="6" fill="#fdf4e6" opacity="0.9" />
      {/* damit na renaissance pero cute */}
      <path d="M38 190 C 38 136 52 116 75 112 C 98 116 112 136 112 190 Z" fill="#a97c50" stroke="#7c5836" strokeWidth="2.4" />
      {/* scalloped na cream collar */}
      <path
        d="M52 122 a7.7 7 0 0 0 15.4 0 a7.7 7 0 0 0 15.4 0 a7.7 7 0 0 0 15.2 0 L98 112 L52 112 Z"
        fill="#fdf4e6"
        stroke="#c9a76d"
        strokeWidth="1.8"
      />
      {/* nakapatong na mga paa na may hawak na rosas */}
      <ellipse cx="66" cy="166" rx="15" ry="8" fill="#fffdfa" stroke="#c76b84" strokeWidth="2.2" transform="rotate(-8 66 166)" />
      <ellipse cx="84" cy="170" rx="14" ry="7.5" fill="#fffdfa" stroke="#c76b84" strokeWidth="2.2" transform="rotate(6 84 170)" />
      <g transform="translate(66 148)">
        <circle cx="9" cy="9" r="8" fill={ROSE} stroke={DEEP} strokeWidth="1.8" />
        <path d="M9 9 m-4.4 0 a4.4 4.4 0 1 1 8 2.6 a3 3 0 1 0 -5.3 -2.6" fill="none" stroke={DEEP} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M9 17 q-1 6 -4 9" stroke={SAGE_DEEP} strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>
      {/* mga tenga — cute at nakatayo */}
      <g transform="rotate(-12 58 34)">
        <ellipse cx="58" cy="34" rx="10" ry="24" fill="#fffdfa" stroke="#c76b84" strokeWidth="2.6" />
        <ellipse cx="58" cy="37" rx="5" ry="16" fill={BLUSH} />
      </g>
      <g transform="rotate(12 92 34)">
        <ellipse cx="92" cy="34" rx="10" ry="24" fill="#fffdfa" stroke="#c76b84" strokeWidth="2.6" />
        <ellipse cx="92" cy="37" rx="5" ry="16" fill={BLUSH} />
      </g>
      {/* malaking cute na ulo */}
      <circle cx="75" cy="80" r="34" fill="#fffdfa" stroke="#c76b84" strokeWidth="2.8" />
      {/* malalaking kumikinang na mata */}
      <circle cx="62" cy="78" r="6" fill={INK} />
      <circle cx="64" cy="76" r="2.2" fill="#fff" />
      <circle cx="60.5" cy="80" r="1" fill="#fff" />
      <circle cx="88" cy="78" r="6" fill={INK} />
      <circle cx="90" cy="76" r="2.2" fill="#fff" />
      <circle cx="86.5" cy="80" r="1" fill="#fff" />
      {/* blush at ilong */}
      <ellipse cx="53" cy="89" rx="6.5" ry="3.8" fill={ROSE} opacity="0.8" />
      <ellipse cx="97" cy="89" rx="6.5" ry="3.8" fill={ROSE} opacity="0.8" />
      <path d="M72.5 85 q2.5 -2 5 0 q-1.2 2.6 -2.5 2.6 q-1.3 0 -2.5 -2.6 Z" fill={DEEP} />
      {/* ang misteryosong (pero cute) na ngiti */}
      <path d="M75 88 v2.6 M75 90.6 q-3 3.4 -6 1 M75 90.6 q3 3.4 6 1" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* banayad na vignette sa mga sulok, para painting ang dating */}
      <rect x="0" y="0" width="150" height="190" fill="none" stroke="#8a6a3f" strokeWidth="6" opacity="0.16" />
    </svg>
  )
}

// Munting ibong lumilipad sa langit.
export function Birdie({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 60 34" aria-hidden="true">
      <ellipse cx="30" cy="20" rx="12" ry="8" fill={BLUSH} stroke={DEEP} strokeWidth="2" />
      <circle cx="42" cy="14" r="7" fill={BLUSH} stroke={DEEP} strokeWidth="2" />
      <path d="M48 13 l6 2 -6 2 Z" fill={GOLD} stroke="#b8933f" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="44" cy="12.5" r="1.4" fill={INK} />
      <path className="bird-wing" d="M28 16 Q 22 4 12 6 Q 20 12 26 20 Z" fill={ROSE} stroke={DEEP} strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 22 q-6 0 -10 4 q6 1 10 -1 Z" fill={ROSE} stroke={DEEP} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

// Wall sconce — kandilang nakasabit sa pader ng pasilyo.
export function WallSconce({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 44 78" aria-hidden="true">
      <defs>
        <radialGradient id="scGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff3c9" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff3c9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="22" cy="22" rx="19" ry="16" fill="url(#scGlow)" />
      {/* apoy at kandila */}
      <ellipse cx="22" cy="21" rx="4" ry="6.5" fill="#f6c65b" stroke="#c99a2e" strokeWidth="1.6" />
      <ellipse cx="20.8" cy="19" rx="1.5" ry="2.6" fill="#fff3c9" />
      <rect x="17" y="27" width="10" height="18" rx="3" fill={CREAM} stroke="#d9bfae" strokeWidth="1.8" />
      <path d="M19 27 q-2 3 0 5" stroke="#d9bfae" strokeWidth="1.4" fill="none" />
      {/* gintong tasa at braso */}
      <path d="M13 45 a9 6 0 0 0 18 0 Z" fill={GOLD} stroke="#8a6a24" strokeWidth="2" />
      <path d="M22 51 C 22 58 16 60 12 64" fill="none" stroke={GOLD} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M22 51 C 22 58 16 60 12 64" fill="none" stroke="#8a6a24" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      {/* plake sa pader */}
      <rect x="8" y="62" width="12" height="14" rx="5" fill={ROSE} stroke={OUT} strokeWidth="2" />
      <circle cx="14" cy="69" r="2.4" fill={BLUSH} stroke={OUT} strokeWidth="1.4" />
    </svg>
  )
}

// Kawaii na araw na may mukha para sa labas ng bahay.
export function SunFace({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="sunG" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0%" stopColor="#f9edc4" />
          <stop offset="100%" stopColor="#ecd28f" />
        </radialGradient>
      </defs>
      {/* mga sinag */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <path
          key={deg}
          d="M50 4 L54 16 L46 16 Z"
          fill="#ecd28f"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="32" fill="url(#sunG)" stroke="#d9b25f" strokeWidth="2.6" />
      {/* natutulog-tuwang mga mata */}
      <path d="M36 48 q5 5 10 0 M54 48 q5 5 10 0" stroke="#b8933f" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      {/* blush at ngiti */}
      <ellipse cx="35" cy="58" rx="4.5" ry="2.6" fill="#f0b7c4" opacity="0.9" />
      <ellipse cx="65" cy="58" rx="4.5" ry="2.6" fill="#f0b7c4" opacity="0.9" />
      <path d="M45 60 q5 5 10 0" stroke="#b8933f" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </svg>
  )
}

// Malagong vine para sa mga sulok ng frame.
export function CornerVine({ size = 150, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 150 150" aria-hidden="true">
      <path
        d="M4 4 C 60 10, 110 30, 146 90 M4 4 C 10 60, 30 110, 90 146"
        fill="none"
        stroke={SAGE_DEEP}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {[
        [40, 12, -20],
        [78, 24, -35],
        [112, 48, -50],
        [136, 74, -60],
        [12, 40, 70],
        [24, 78, 55],
        [48, 112, 40],
        [74, 136, 30],
      ].map(([x, y, deg]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="9" ry="4.2" fill={SAGE} transform={`rotate(${deg} ${x} ${y})`} />
      ))}
      <VineRose x={16} y={16} r={11} />
      <VineRose x={64} y={22} r={7} />
      <VineRose x={22} y={64} r={7} />
      <VineRose x={104} y={42} r={6} />
      <VineRose x={42} y={104} r={6} />
      <VineRose x={134} y={88} r={5} />
      <VineRose x={88} y={134} r={5} />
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
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      ))}
      <rect x="0" y="34" width="1000" height="8" rx="4" fill={BLUSH} stroke={OUT} strokeWidth="2" />
      <rect x="0" y="56" width="1000" height="8" rx="4" fill={BLUSH} stroke={OUT} strokeWidth="2" />
      <path
        d="M0 22 C 90 4, 200 34, 300 18 S 500 2, 620 20 S 850 34, 1000 14"
        fill="none"
        stroke={SAGE_DEEP}
        strokeWidth="2.4"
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
          <VineRose x={x + 26} y={i % 2 ? 22 : 12} r={5.5} />
        </g>
      ))}
    </svg>
  )
}

/* ── The cottage house (interactive!) ───────────── */

export function CottageHouse({ onDoor, onWindow, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 380 320" role="img" aria-label="a little pink cottage">
      {/* chimney + smoke */}
      <rect x="268" y="42" width="28" height="66" rx="4" fill={DEEP} stroke={OUT} strokeWidth="3" />
      <rect x="262" y="36" width="40" height="14" rx="5" fill={ROSE} stroke={OUT} strokeWidth="3" />
      <circle className="smoke smoke-1" cx="284" cy="24" r="8" fill={CREAM} opacity="0.8" />
      <circle className="smoke smoke-2" cx="296" cy="10" r="6" fill={CREAM} opacity="0.6" />
      {/* roof */}
      <path d="M22 158 L190 34 L358 158 Z" fill={ROSE} stroke={OUT} strokeWidth="4" strokeLinejoin="round" />
      <path d="M58 158 L190 61 L322 158 Z" fill="none" stroke={OUT} strokeWidth="1.8" opacity="0.35" />
      {/* scalloped roof trim */}
      {Array.from({ length: 11 }, (_, i) => 35 + i * 31).map((x) => (
        <path key={x} d={`M${x} 158 a15.5 13 0 0 0 31 0 Z`} fill={BLUSH} stroke={OUT} strokeWidth="2.4" />
      ))}
      {/* wall */}
      <rect x="52" y="158" width="276" height="132" rx="8" fill={CREAM} stroke={OUT} strokeWidth="4" />
      {/* door — knock to enter */}
      <g
        className="house-hotspot"
        role="button"
        tabIndex={0}
        aria-label="Open the front door to the Bunny Room"
        onClick={onDoor}
        onKeyDown={(e) => e.key === 'Enter' && onDoor(e)}
      >
        <path
          d="M158 290 v-64 a32 32 0 0 1 64 0 v64 Z"
          fill={WOOD}
          stroke={OUT}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M190 290 v-92 M166 236 h48 M166 262 h48" stroke={OUT} strokeWidth="2" opacity="0.45" fill="none" />
        <circle cx="177" cy="252" r="4.5" fill={GOLD} stroke={OUT} strokeWidth="2" />
        <path
          d="M190 214 c-3.6 -4.4 -10 -1.6 -10 3 c0 3.4 4.4 7 10 10.4 c5.6 -3.4 10 -7 10 -10.4 c0 -4.6 -6.4 -7.4 -10 -3 Z"
          fill={BLUSH}
          stroke={OUT}
          strokeWidth="2"
        />
      </g>
      {/* windows — peek inside */}
      {[78, 246].map((x, i) => (
        <g
          key={x}
          className="house-hotspot"
          role="button"
          tabIndex={0}
          aria-label={i === 0 ? 'Peek through the window into the Kitty Parlor' : 'Peek through the window into the Kitty Parlor'}
          onClick={onWindow}
          onKeyDown={(e) => e.key === 'Enter' && onWindow(e)}
        >
          <rect x={x - 8} y="176" width="72" height="60" rx="8" fill={BLUSH} stroke={OUT} strokeWidth="3.4" />
          <rect x={x} y="184" width="56" height="44" rx="5" fill="#fdf0e6" stroke={OUT} strokeWidth="2.6" />
          <path d={`M${x + 28} 184 v44 M${x} 206 h56`} stroke={OUT} strokeWidth="2.2" />
          {/* shutters */}
          <rect x={x - 22} y="178" width="13" height="56" rx="4" fill={ROSE} stroke={OUT} strokeWidth="2.4" />
          <rect x={x + 65} y="178" width="13" height="56" rx="4" fill={ROSE} stroke={OUT} strokeWidth="2.4" />
          {/* window box */}
          <rect x={x - 12} y="236" width="80" height="14" rx="5" fill={WOOD} stroke={OUT} strokeWidth="2.6" />
          <VineRose x={x + 4} y={234} r={7} />
          <VineRose x={x + 28} y={231} r={8} />
          <VineRose x={x + 52} y={234} r={7} />
        </g>
      ))}
      {/* climbing roses up the walls */}
      <path
        d="M56 290 C 48 240, 62 200, 52 170 M324 290 C 332 244, 318 206, 328 172"
        fill="none"
        stroke={SAGE_DEEP}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {[
        [58, 268, -30],
        [52, 232, 30],
        [60, 198, -25],
        [322, 270, 30],
        [328, 236, -30],
        [320, 202, 25],
      ].map(([x, y, deg]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="8" ry="4" fill={SAGE} transform={`rotate(${deg} ${x} ${y})`} />
      ))}
      <VineRose x={54} y={252} r={7} />
      <VineRose x={60} y={214} r={6} />
      <VineRose x={50} y={182} r={7.5} />
      <VineRose x={326} y={254} r={7} />
      <VineRose x={320} y={218} r={6} />
      <VineRose x={330} y={186} r={7.5} />
      {/* roses along the roofline */}
      <VineRose x={190} y={40} r={9} />
      <VineRose x={166} y={54} r={6} />
      <VineRose x={214} y={54} r={6} />
    </svg>
  )
}

// Garden gate na may rose arch — pasukan papunta sa Rose Garden.
export function GardenGate({ onEnter, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 220 230" role="img" aria-label="a rose-covered garden gate">
      <g
        className="house-hotspot"
        role="button"
        tabIndex={0}
        aria-label="Open the gate to the Rose Garden"
        onClick={onEnter}
        onKeyDown={(e) => e.key === 'Enter' && onEnter(e)}
      >
        {/* arch */}
        <path
          d="M28 226 V96 a82 78 0 0 1 164 0 V226"
          fill="none"
          stroke={WOOD}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M28 226 V96 a82 78 0 0 1 164 0 V226"
          fill="none"
          stroke={OUT}
          strokeWidth="2.4"
          opacity="0.5"
        />
        {/* little gate doors */}
        {[46, 112].map((x) => (
          <g key={x}>
            <rect x={x} y="150" width="62" height="76" rx="6" fill="none" stroke={CREAM} strokeWidth="0" />
            {[0, 15, 30, 45, 60].map((o) => (
              <path key={o} d={`M${x + o} 226 V162 a6 6 0 0 1 4 -6`} fill="none" stroke={CREAM} strokeWidth="7" strokeLinecap="round" />
            ))}
            <rect x={x - 2} y="180" width="66" height="7" rx="3.5" fill={BLUSH} stroke={OUT} strokeWidth="1.8" />
            <rect x={x - 2} y="206" width="66" height="7" rx="3.5" fill={BLUSH} stroke={OUT} strokeWidth="1.8" />
          </g>
        ))}
        {/* roses over the arch */}
        <path
          d="M24 130 C 40 70, 90 30, 110 28 C 130 30, 180 70, 196 130"
          fill="none"
          stroke={SAGE_DEEP}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {[
          [34, 108, -50],
          [56, 66, -35],
          [90, 38, -15],
          [130, 38, 15],
          [164, 66, 35],
          [186, 108, 50],
        ].map(([x, y, deg]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="9" ry="4.4" fill={SAGE} transform={`rotate(${deg} ${x} ${y})`} />
        ))}
        <VineRose x={44} y={88} r={8} />
        <VineRose x={72} y={50} r={9} />
        <VineRose x={110} y={32} r={10} />
        <VineRose x={148} y={50} r={9} />
        <VineRose x={176} y={88} r={8} />
        <VineRose x={28} y={130} r={6.5} />
        <VineRose x={192} y={130} r={6.5} />
      </g>
    </svg>
  )
}

/* ── Little props for the artwork scenes ────────── */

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
        strokeWidth="2.2"
      />
      <path
        d="M17 10 C15 6 13 5 10 4 C14 3 16 4 17 6 C18 4 20 3 24 4 C21 5 19 6 17 10 Z"
        fill={SAGE}
        stroke={SAGE_DEEP}
        strokeWidth="1.6"
      />
      {[[12, 16], [17, 15], [22, 16], [14, 22], [20, 22], [17, 27]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill={CREAM} />
      ))}
    </svg>
  )
}

export function Teacup({ size = 30, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 36 34" aria-hidden="true">
      <path d="M4 12 h22 v7 a11 9 0 0 1 -22 0 Z" fill={CREAM} stroke={OUT} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M26 14 c6 -1 8 3 5 6 c-2 2 -4 2 -6 1" fill="none" stroke={OUT} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="15" cy="12" rx="11" ry="3" fill={BLUSH} stroke={OUT} strokeWidth="2" />
      <path d="M11 7 q1.5 -2.5 0 -5 M19 7 q1.5 -2.5 0 -5" stroke={OUT} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
      <ellipse cx="15" cy="31" rx="12" ry="2.4" fill="none" stroke={OUT} strokeWidth="2" />
      <circle cx="12" cy="17" r="2.2" fill={ROSE} />
      <circle cx="18" cy="19" r="1.6" fill={ROSE} opacity="0.8" />
    </svg>
  )
}

export function Balloon({ size = 40, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 1.6} viewBox="0 0 40 64" aria-hidden="true">
      <path
        d="M20 4 C31 4 37 12 37 21 C37 31 28 39 20 43 C12 39 3 31 3 21 C3 12 9 4 20 4 Z"
        fill={ROSE}
        stroke={DEEP}
        strokeWidth="2.4"
      />
      <path d="M12 12 c2 -3 5 -4 7 -4" stroke={CREAM} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M17 43 l3 5 l3 -5 Z" fill={DEEP} />
      <path d="M20 48 C 16 54, 24 58, 20 64" fill="none" stroke={OUT} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Butterfly({ size = 34, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 0.8} viewBox="0 0 34 27" aria-hidden="true">
      <ellipse cx="10" cy="9" rx="9" ry="7.5" fill={BLUSH} stroke={DEEP} strokeWidth="2" />
      <ellipse cx="24" cy="9" rx="9" ry="7.5" fill={BLUSH} stroke={DEEP} strokeWidth="2" />
      <ellipse cx="12" cy="19" rx="6" ry="5" fill={ROSE} stroke={DEEP} strokeWidth="2" />
      <ellipse cx="22" cy="19" rx="6" ry="5" fill={ROSE} stroke={DEEP} strokeWidth="2" />
      <rect x="15.4" y="6" width="3.2" height="16" rx="1.6" fill={INK} />
      <path d="M15 6 Q13 2 10 1 M19 6 Q21 2 24 1" stroke={INK} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <circle cx="10" cy="9" r="2" fill={CREAM} />
      <circle cx="24" cy="9" r="2" fill={CREAM} />
    </svg>
  )
}

export function Cupcake({ size = 34, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 1.06} viewBox="0 0 34 36" aria-hidden="true">
      <path d="M6 20 h22 l-3 14 h-16 Z" fill={WOOD} stroke={OUT} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M9 21 v11 M14 21 v12 M20 21 v12 M25 21 v11" stroke={OUT} strokeWidth="1.6" opacity="0.5" />
      <path
        d="M5 20 C2 12 8 6 13 8 C14 3 24 3 25 8 C30 6 33 13 28 20 Z"
        fill={BLUSH}
        stroke={OUT}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="17" cy="4.5" r="3.4" fill={ROSE} stroke={DEEP} strokeWidth="1.8" />
      {[[11, 14], [17, 12], [23, 14]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" fill={DEEP} />
      ))}
    </svg>
  )
}

export function YarnBall({ size = 32, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="15" cy="16" r="12" fill={ROSE} stroke={DEEP} strokeWidth="2.2" />
      <path
        d="M5 12 C 12 8, 20 8, 26 13 M4 18 C 12 14, 20 14, 26 19 M7 24 C 13 20, 20 20, 25 24"
        fill="none"
        stroke={DEEP}
        strokeWidth="1.6"
        opacity="0.7"
      />
      <path d="M26 20 C 30 22, 31 26, 30 31" fill="none" stroke={DEEP} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function LoveLetter({ size = 36, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 0.72} viewBox="0 0 36 26" aria-hidden="true">
      <rect x="2" y="2" width="32" height="22" rx="4" fill={CREAM} stroke={OUT} strokeWidth="2.2" />
      <path d="M3 4 L18 15 L33 4" fill="none" stroke={OUT} strokeWidth="2" strokeLinejoin="round" />
      <path
        d="M18 22 c-2.4 -2.9 -6.6 -1 -6.6 2 c0 2.2 2.9 4.6 6.6 6.8 c3.7 -2.2 6.6 -4.6 6.6 -6.8 c0 -3 -4.2 -4.9 -6.6 -2 Z"
        transform="translate(0 -12) scale(0.6) translate(12 10)"
        fill={ROSE}
        stroke={DEEP}
        strokeWidth="2"
      />
    </svg>
  )
}

export function FlowerCrown({ size = 64, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 0.4} viewBox="0 0 64 26" aria-hidden="true">
      <path d="M4 20 C 20 6, 44 6, 60 20" fill="none" stroke={SAGE_DEEP} strokeWidth="2.4" strokeLinecap="round" />
      {[[10, 16, -30], [50, 16, 30]].map(([x, y, deg]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="7" ry="3.4" fill={SAGE} transform={`rotate(${deg} ${x} ${y})`} />
      ))}
      <VineRose x={20} y={11} r={6} />
      <VineRose x={32} y={8} r={7.5} />
      <VineRose x={44} y={11} r={6} />
    </svg>
  )
}

export function Moon({ size = 44, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 44 44" aria-hidden="true">
      <path
        d="M30 4 A19 19 0 1 0 40 30 A15 15 0 0 1 30 4 Z"
        fill={GOLD}
        stroke="#b8933f"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function WateringCan({ size = 44, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 0.8} viewBox="0 0 44 35" aria-hidden="true">
      <rect x="12" y="12" width="20" height="18" rx="5" fill={BLUSH} stroke={OUT} strokeWidth="2.4" />
      <path d="M12 16 L2 8 M2 8 l-1 4 m1 -4 l4 -1" stroke={OUT} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <circle cx="3" cy="8" r="3.4" fill={ROSE} stroke={OUT} strokeWidth="1.8" />
      <path d="M32 15 c7 -1 9 6 4 9" fill="none" stroke={OUT} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M17 12 a7 7 0 0 1 10 0" fill="none" stroke={OUT} strokeWidth="2.4" />
      <VineRose x={22} y={21} r={5} />
    </svg>
  )
}

export function Basket({ size = 44, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 0.8} viewBox="0 0 44 35" aria-hidden="true">
      <path d="M8 14 a14 12 0 0 1 28 0" fill="none" stroke={WOOD} strokeWidth="3.4" />
      <path d="M4 14 h36 l-4 18 h-28 Z" fill={WOOD} stroke={OUT} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M10 18 h24 M9 24 h26 M12 29 h20" stroke={OUT} strokeWidth="1.4" opacity="0.45" />
      <VineRose x={14} y={12} r={5.5} />
      <VineRose x={24} y={10} r={6.5} />
      <VineRose x={33} y={12} r={5.5} />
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

// Terracotta pot na may malagong halaman — may shading para
// may volume, hindi flat na sticker.
export function PottedPlant({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 110 150" aria-hidden="true">
      <defs>
        <linearGradient id="ppPot" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#eab08d" />
          <stop offset="45%" stopColor="#d9a48a" />
          <stop offset="100%" stopColor="#a9714f" />
        </linearGradient>
        <linearGradient id="ppRim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f2c3a3" />
          <stop offset="60%" stopColor="#e3b295" />
          <stop offset="100%" stopColor="#b97e5c" />
        </linearGradient>
        <radialGradient id="ppRose" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0%" stopColor="#f3c1cc" />
          <stop offset="60%" stopColor="#e8a7b4" />
          <stop offset="100%" stopColor="#cc7d92" />
        </radialGradient>
      </defs>
      <path
        d="M55 96 C 50 70 40 52 24 40 M55 96 C 58 64 66 48 84 36 M55 96 C 54 76 50 62 55 44"
        fill="none"
        stroke={SAGE_DEEP}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* madidilim na dahon sa likod para may lalim */}
      {[
        [30, 46, -38],
        [70, 50, 30],
        [50, 58, -8],
        [60, 40, 14],
      ].map(([x, y, deg]) => (
        <ellipse
          key={`b-${x}-${y}`}
          cx={x}
          cy={y}
          rx="13"
          ry="6"
          fill="#6d8360"
          transform={`rotate(${deg} ${x} ${y})`}
        />
      ))}
      {[
        [24, 40, -40],
        [36, 58, -25],
        [46, 76, -15],
        [84, 36, 40],
        [74, 54, 25],
        [64, 72, 15],
        [55, 44, 0],
        [30, 48, -60],
        [78, 46, 60],
      ].map(([x, y, deg]) => (
        <g key={`${x}-${y}`} transform={`rotate(${deg} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="13" ry="6" fill={SAGE} stroke={SAGE_DEEP} strokeWidth="1.6" />
          <path d={`M${x - 9} ${y} h18`} stroke="#c3d4b2" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
        </g>
      ))}
      {[
        [43, 26, 1],
        [14, 52, 0.7],
        [80, 50, 0.7],
      ].map(([tx, ty, s]) => (
        <g key={`${tx}-${ty}`} transform={`translate(${tx} ${ty}) scale(${s})`}>
          <circle cx="12" cy="12" r="9" fill="url(#ppRose)" stroke={DEEP} strokeWidth="1.6" />
          <path d="M12 12 m-5 0 a5 5 0 1 1 9 3 a3.4 3.4 0 1 0 -6 -3" fill="none" stroke={DEEP} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="8" cy="8" r="2" fill="#fbe0e7" opacity="0.9" />
        </g>
      ))}
      {/* paso na may rim, lupa, at side shading */}
      <path d="M26 96 h58 l-8 50 h-42 Z" fill="url(#ppPot)" stroke={OUT} strokeWidth="3" strokeLinejoin="round" />
      <path d="M33 100 C 34 118 36 132 39 142" stroke="#f5cdae" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      <rect x="20" y="88" width="70" height="15" rx="7.5" fill="url(#ppRim)" stroke={OUT} strokeWidth="3" />
      <ellipse cx="55" cy="89" rx="28" ry="4.5" fill="#7a5138" opacity="0.85" />
      <path
        d="M42 118 c-3.4 -4.2 -9.4 -1.4 -9.4 3 c0 3.2 4.2 6.6 9.4 9.8 c5.2 -3.2 9.4 -6.6 9.4 -9.8 c0 -4.4 -6 -7.2 -9.4 -3 Z"
        transform="translate(13 -4)"
        fill={BLUSH}
        stroke={OUT}
        strokeWidth="2"
      />
    </svg>
  )
}

// Nakasabit na lampara mula sa kisame ng pasilyo.
export function HallLamp({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 70 120" aria-hidden="true">
      <line x1="35" y1="0" x2="35" y2="34" stroke={OUT} strokeWidth="3" />
      <circle cx="35" cy="36" r="4" fill={GOLD} stroke={OUT} strokeWidth="2" />
      {/* scalloped shade */}
      <path
        d="M13 66 C 13 46 22 38 35 38 C 48 38 57 46 57 66 Z"
        fill={BLUSH}
        stroke={OUT}
        strokeWidth="2.8"
      />
      <path
        d="M13 66 a5.5 5 0 0 0 11 0 a5.5 5 0 0 0 11 0 a5.5 5 0 0 0 11 0 a5.5 5 0 0 0 11 0"
        fill={BLUSH}
        stroke={OUT}
        strokeWidth="2.4"
      />
      {/* glow */}
      <ellipse cx="35" cy="78" rx="17" ry="10" fill="#f7e9b8" opacity="0.8" />
      <ellipse cx="35" cy="86" rx="24" ry="14" fill="#f7e9b8" opacity="0.35" />
      <circle cx="35" cy="74" r="7" fill={GOLD} stroke="#b8933f" strokeWidth="2" />
      <g transform="translate(27 42) scale(0.65)">
        <circle cx="12" cy="12" r="9" fill={ROSE} stroke={DEEP} strokeWidth="1.8" />
        <path d="M12 12 m-5 0 a5 5 0 1 1 9 3 a3.4 3.4 0 1 0 -6 -3" fill="none" stroke={DEEP} strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  )
}

// Munting kahoy na mesa — may makikitang ibabaw at makapal na
// gilid para may volume.
export function SideTable({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 150 126" aria-hidden="true">
      <defs>
        <linearGradient id="stTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efc4a4" />
          <stop offset="100%" stopColor="#d9a48a" />
        </linearGradient>
        <linearGradient id="stLeg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9a48a" />
          <stop offset="100%" stopColor="#a9714f" />
        </linearGradient>
      </defs>
      {/* ibabaw ng mesa — nakikita ang surface (perspective) */}
      <ellipse cx="75" cy="14" rx="69" ry="11" fill="url(#stTop)" stroke={OUT} strokeWidth="3" />
      <ellipse cx="75" cy="12" rx="58" ry="7.5" fill="#f6d4b6" opacity="0.75" />
      {/* makapal na gilid ng mesa */}
      <path
        d="M6 14 a69 11 0 0 0 138 0 v11 a69 11 0 0 1 -138 0 Z"
        fill={WOOD_DEEP}
        stroke={OUT}
        strokeWidth="3"
      />
      {/* scalloped apron */}
      <path
        d="M20 34 a11.5 9 0 0 0 23 0 a11.5 9 0 0 0 23 0 a11.5 9 0 0 0 23 0 a11.5 9 0 0 0 23 0 a11.5 9 0 0 0 18 0"
        fill={BLUSH}
        stroke={OUT}
        strokeWidth="2.4"
      />
      {/* mga binti — apat, may perspective at shading */}
      <path d="M30 34 L24 116" stroke="url(#stLeg)" strokeWidth="11" strokeLinecap="round" />
      <path d="M120 34 L126 116" stroke="url(#stLeg)" strokeWidth="11" strokeLinecap="round" />
      <path d="M52 32 L49 100" stroke="#8f5c3e" strokeWidth="9" strokeLinecap="round" />
      <path d="M98 32 L101 100" stroke="#8f5c3e" strokeWidth="9" strokeLinecap="round" />
      <path d="M30 34 L24 116 M120 34 L126 116" stroke={OUT} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
      {/* lower shelf na may lalim */}
      <ellipse cx="75" cy="78" rx="50" ry="7" fill={WOOD} stroke={OUT} strokeWidth="2.2" />
      <ellipse cx="75" cy="76" rx="42" ry="4.6" fill="#e8bd9c" opacity="0.7" />
      <path
        d="M75 48 c-4 -4.8 -10.6 -1.6 -10.6 3.4 c0 3.6 4.8 7.4 10.6 11 c5.8 -3.6 10.6 -7.4 10.6 -11 c0 -5 -6.6 -8.2 -10.6 -3.4 Z"
        fill={ROSE}
        stroke={OUT}
        strokeWidth="2.2"
      />
    </svg>
  )
}

// Pinong vase na may bouquet ng mga rosas.
export function RoseVase({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 90 140" aria-hidden="true">
      {[
        [45, 30, 11],
        [26, 40, 9],
        [64, 40, 9],
        [36, 24, 7.5],
        [56, 24, 7.5],
      ].map(([x, y, r]) => (
        <g key={`${x}-${y}`} transform={`translate(${x - r} ${y - r}) scale(${r / 12})`}>
          <circle cx="12" cy="12" r="11" fill={ROSE} stroke={DEEP} strokeWidth="2" />
          <path d="M12 12 m-6 0 a6 6 0 1 1 11 3.6 a4 4 0 1 0 -7.3 -3.6" fill="none" stroke={DEEP} strokeWidth="1.7" strokeLinecap="round" />
        </g>
      ))}
      <ellipse cx="20" cy="52" rx="10" ry="4.6" fill={SAGE} transform="rotate(-40 20 52)" />
      <ellipse cx="70" cy="52" rx="10" ry="4.6" fill={SAGE} transform="rotate(40 70 52)" />
      <ellipse cx="45" cy="50" rx="4.6" ry="10" fill={SAGE} />
      {/* vase na may side shading at kislap para bilog ang dating */}
      <defs>
        <linearGradient id="rvBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fffdfa" />
          <stop offset="55%" stopColor="#f7ebe2" />
          <stop offset="100%" stopColor="#d9bfae" />
        </linearGradient>
      </defs>
      <path
        d="M30 58 C 26 70 22 76 22 90 C 22 112 32 122 45 122 C 58 122 68 112 68 90 C 68 76 64 70 60 58 Z"
        fill="url(#rvBody)"
        stroke={OUT}
        strokeWidth="3"
      />
      <path d="M31 72 C 28 84 28 100 33 110" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75" />
      <ellipse cx="45" cy="58" rx="15" ry="4.6" fill={BLUSH} stroke={OUT} strokeWidth="2.2" />
      <ellipse cx="45" cy="58" rx="9" ry="2.6" fill="#b98a96" opacity="0.8" />
      <path d="M34 88 q11 8 22 0 M34 98 q11 8 22 0" stroke={ROSE} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="45" cy="80" r="3.4" fill={ROSE} />
      <ellipse cx="45" cy="123" rx="17" ry="4.6" fill="#d9bfae" stroke={OUT} strokeWidth="2.4" />
    </svg>
  )
}

/* ── Cottagecore na dekorasyon para sa langit at plaza ── */

// Pastel na bahaghari — mababaw at malapad na arko na umaabot sa
// magkabilang gilid (mga dulo sa x=0 at x=320) nang hindi kailangang
// gawing napakalapad ng elemento, kaya walang overflow/scroll.
export function Rainbow({ className = '' }) {
  const cx = 160
  const cy = 201.6
  const ux = 0.891
  const uy = -0.4544
  const cols = ['#f4b3c1', '#f6ccae', '#f6e2ac', '#c7e0b6', '#bcd7ec']
  return (
    <svg className={className} viewBox="0 0 320 150" aria-hidden="true">
      {cols.map((c, i) => {
        const r = 179.6 - i * 11.5
        const lx = (cx - ux * r).toFixed(1)
        const rx = (cx + ux * r).toFixed(1)
        const y = (cy + uy * r).toFixed(1)
        return (
          <path
            key={c}
            d={`M${lx} ${y} A ${r} ${r} 0 0 1 ${rx} ${y}`}
            fill="none"
            stroke={c}
            strokeWidth="11.5"
          />
        )
      })}
    </svg>
  )
}

// Nakabiting mga watawat (bunting) — string ng pennant na pastel.
export function Bunting({ className = '' }) {
  const cols = [BLUSH, ROSE, '#f6e2ac', '#c7e0b6', '#bcd7ec']
  const n = 13
  const bezY = (t) => (1 - t) ** 2 * 9 + 2 * (1 - t) * t * 30 + t ** 2 * 9
  const flags = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1)
    return { x: 10 + t * 300, y: bezY(t), c: cols[i % cols.length] }
  })
  return (
    <svg className={className} viewBox="0 0 320 46" aria-hidden="true">
      <path d="M8 9 Q160 30 312 9" fill="none" stroke={WOOD_DEEP} strokeWidth="2" />
      {flags.map((f) => (
        <path
          key={f.x}
          d={`M${f.x - 9} ${f.y} L${f.x + 9} ${f.y} L${f.x} ${f.y + 19} Z`}
          fill={f.c}
          stroke={OUT}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  )
}

// Kyut na kabute na may mukha at puting batik.
export function Mushroom({ size = 40, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M14 38 C13 30 13 26 15 22 L25 22 C27 26 27 30 26 38 Z" fill="#fdf3ea" stroke={OUT} strokeWidth="2" />
      <path d="M4 23 C4 10 12 4 20 4 C28 4 36 10 36 23 Z" fill={ROSE} stroke={DEEP} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="13" cy="14" r="3" fill="#fffdfa" />
      <circle cx="24" cy="11" r="2.4" fill="#fffdfa" />
      <circle cx="29" cy="18" r="2.2" fill="#fffdfa" />
      <circle cx="16" cy="30" r="1.4" fill={INK} />
      <circle cx="24" cy="30" r="1.4" fill={INK} />
      <path d="M18 33 q2 1.6 4 0" stroke={INK} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <ellipse cx="14" cy="32" rx="2" ry="1.2" fill={ROSE} opacity="0.7" />
      <ellipse cx="26" cy="32" rx="2" ry="1.2" fill={ROSE} opacity="0.7" />
    </svg>
  )
}

// Munting lumulutang na puso.
export function Heart({ size = 22, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 22" aria-hidden="true">
      <path
        d="M12 21 C4 15 1 10 1 6.5 C1 3.4 3.4 1 6.5 1 C8.7 1 10.9 2.3 12 4.3 C13.1 2.3 15.3 1 17.5 1 C20.6 1 23 3.4 23 6.5 C23 10 20 15 12 21 Z"
        fill={BLUSH}
        stroke={OUT}
        strokeWidth="2"
      />
    </svg>
  )
}

// Munting bubuyog.
export function Bee({ size = 28, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 0.8} viewBox="0 0 30 24" aria-hidden="true">
      <ellipse cx="12" cy="7" rx="6" ry="4" fill="#fffdfa" stroke={OUT} strokeWidth="1.6" opacity="0.92" />
      <ellipse cx="18" cy="7" rx="6" ry="4" fill="#fffdfa" stroke={OUT} strokeWidth="1.6" opacity="0.92" />
      <ellipse cx="15" cy="15" rx="9" ry="7" fill={GOLD} stroke={INK} strokeWidth="2" />
      <path d="M13 9 L13 21 M17.5 9 L17.5 21" stroke={INK} strokeWidth="2" />
      <circle cx="8.5" cy="14" r="1.3" fill={INK} />
      <path d="M6 12.5 q-3 1 0 3" stroke={INK} strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  )
}

// Kawaii na ulap na may mukha at pisngi.
export function HappyCloud({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 180 86" aria-hidden="true">
      <ellipse cx="55" cy="50" rx="42" ry="22" fill="#fffdfa" />
      <ellipse cx="100" cy="38" rx="40" ry="25" fill="#fffdfa" />
      <ellipse cx="140" cy="52" rx="34" ry="18" fill="#fffdfa" />
      <ellipse cx="92" cy="58" rx="64" ry="18" fill="#fffdfa" />
      <circle cx="80" cy="46" r="3.4" fill={INK} />
      <circle cx="113" cy="46" r="3.4" fill={INK} />
      <circle cx="81.4" cy="44.8" r="1.1" fill="#fff" />
      <circle cx="114.4" cy="44.8" r="1.1" fill="#fff" />
      <path d="M90 54 q6.5 5.5 13 0" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <ellipse cx="71" cy="53" rx="6.5" ry="3.6" fill={ROSE} opacity="0.6" />
      <ellipse cx="122" cy="53" rx="6.5" ry="3.6" fill={ROSE} opacity="0.6" />
    </svg>
  )
}

// Munting bituin na may mukha.
export function Star({ size = 26, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
      <path
        d="M15 2 L18.6 11 L28 11.6 L20.6 17.6 L23.2 27 L15 21.4 L6.8 27 L9.4 17.6 L2 11.6 L11.4 11 Z"
        fill="#f8e6b0"
        stroke={GOLD}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12.4" cy="14.6" r="1.2" fill={INK} />
      <circle cx="17.6" cy="14.6" r="1.2" fill={INK} />
      <path d="M13.4 17 q1.6 1.3 3.2 0" stroke={INK} strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

// Kumpol ng damo na may munting bulaklak — pandekorasyon sa lupa.
export function GrassTuft({ className = '' }) {
  const blades =
    'M8 46 C6 34 4 28 2 22 M15 46 C13 30 13 22 11 14 M23 46 C23 30 25 22 27 14 M31 46 C31 32 33 26 35 20 M41 46 C43 32 47 26 51 20 M49 46 C51 34 55 30 59 26'
  return (
    <svg className={className} viewBox="0 0 62 48" aria-hidden="true">
      <path d={blades} fill="none" stroke={SAGE_DEEP} strokeWidth="3.4" strokeLinecap="round" />
      <path d={blades} fill="none" stroke={SAGE} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="27" cy="12" r="4.2" fill={ROSE} stroke={DEEP} strokeWidth="1.4" />
      <circle cx="27" cy="12" r="1.7" fill={GOLD} />
      <circle cx="11" cy="12" r="3.3" fill="#fffdfa" stroke="#e3d2c0" strokeWidth="1.2" />
      <circle cx="11" cy="12" r="1.3" fill={GOLD} />
    </svg>
  )
}

// Lobo na may basket at kunehong sakay — pampuno ng gitnang langit.
export function HotAirBalloon({ size = 92, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 1.5} viewBox="0 0 100 150" aria-hidden="true">
      <defs>
        <linearGradient id="habG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbdde3" />
          <stop offset="100%" stopColor="#eaa9b8" />
        </linearGradient>
      </defs>
      <path d="M50 6 C20 6 8 32 8 54 C8 80 34 100 50 106 C66 100 92 80 92 54 C92 32 80 6 50 6 Z" fill="url(#habG)" stroke={DEEP} strokeWidth="3" strokeLinejoin="round" />
      <path d="M26 14 C16 44 20 82 38 102 C30 80 28 44 34 16 Z" fill="#f6d7ae" opacity="0.75" />
      <path d="M74 14 C84 44 80 82 62 102 C70 80 72 44 66 16 Z" fill="#cfe3bf" opacity="0.75" />
      <path d="M50 6 C36 34 36 82 50 106 M50 6 C64 34 64 82 50 106 M26 14 C16 44 20 82 38 102 M74 14 C84 44 80 82 62 102" fill="none" stroke="#fffdfa" strokeWidth="2.2" opacity="0.6" />
      <path d="M50 46 c-5 -6 -13 -2 -13 4 c0 5 6 10 13 15 c7 -5 13 -10 13 -15 c0 -6 -8 -10 -13 -4 Z" fill={ROSE} stroke={DEEP} strokeWidth="2.2" />
      <path d="M34 102 q4 6 8 0 q4 6 8 0 q4 6 8 0" fill="none" stroke={DEEP} strokeWidth="2.2" />
      <path d="M36 104 L44 126 M64 104 L56 126 M50 106 L50 126" stroke={INK} strokeWidth="1.5" />
      <path d="M42 126 L58 126 L55 142 L45 142 Z" fill={WOOD} stroke={WOOD_DEEP} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M45 132 h10 M45 137 h10" stroke={WOOD_DEEP} strokeWidth="1.3" opacity="0.6" />
      <ellipse cx="48" cy="121" rx="2.1" ry="6" fill={CREAM} stroke={OUT} strokeWidth="1.5" />
      <ellipse cx="53" cy="121" rx="2.1" ry="6" fill={CREAM} stroke={OUT} strokeWidth="1.5" />
      <circle cx="50.5" cy="126" r="4.6" fill={CREAM} stroke={OUT} strokeWidth="1.6" />
      <circle cx="48.8" cy="125.4" r="0.9" fill={INK} />
      <circle cx="52.2" cy="125.4" r="0.9" fill={INK} />
    </svg>
  )
}

// Munting kulay-rosas na ladybug.
export function Ladybug({ size = 22, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
      <path d="M11 6 q-3 -3 -6 -4 M19 6 q3 -3 6 -4" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="15" cy="18" rx="11" ry="9.5" fill="#e87f92" stroke={DEEP} strokeWidth="2" />
      <ellipse cx="15" cy="9" rx="5.5" ry="4.5" fill={INK} />
      <circle cx="13" cy="8.4" r="1" fill="#fff" />
      <circle cx="17" cy="8.4" r="1" fill="#fff" />
      <line x1="15" y1="10" x2="15" y2="27" stroke={DEEP} strokeWidth="1.4" />
      <circle cx="9.6" cy="16" r="1.6" fill={INK} />
      <circle cx="20.4" cy="16" r="1.6" fill={INK} />
      <circle cx="10.6" cy="22" r="1.4" fill={INK} />
      <circle cx="19.4" cy="22" r="1.4" fill={INK} />
    </svg>
  )
}

// Kyut na tulip para sa damuhan.
export function Tulip({ size = 26, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 1.5} viewBox="0 0 26 40" aria-hidden="true">
      <path d="M13 40 V17" stroke={SAGE_DEEP} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M13 30 C6 29 3 23 4 18 C9 19 13 23 13 30 Z" fill={SAGE} stroke={SAGE_DEEP} strokeWidth="1.6" />
      <path d="M5 17 C4 9 8 4 13 4 C18 4 22 9 21 17 C17 20 9 20 5 17 Z" fill={ROSE} stroke={DEEP} strokeWidth="2" strokeLinejoin="round" />
      <path d="M13 4 C11 9 11 14 13 18 M8 15 C7 10 9 6 13 5 M18 15 C19 10 17 6 13 5" fill="none" stroke={DEEP} strokeWidth="1.5" opacity="0.5" />
    </svg>
  )
}
