// Mga bahagi ng museo at hardin: pinto na bumubukas papasok sa
// galerya, bintanang may sumisilip na kitty, rose archway papunta sa
// sculpture garden, mailbox ng curator, at iba pang istruktura.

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

// Greek na templo ng sining: hexastyle na kolonada ng mga haliging
// Doric na may malapad na gitnang pasukan, triglyph frieze, pediment
// na may relief at palmette acroteria, at malawak na marmol na hagdan.
// Nasa gitna at malaki — pastel na marmol pa rin ang paleta.
function Palmette({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth="1.8">
      <path d="M0 0 C -3 -15 -3 -20 0 -24 C 3 -20 3 -15 0 0 Z" fill={BLUSH} />
      <path d="M0 0 C -9 -11 -13 -15 -13 -21 C -8 -19 -4 -12 0 0 Z" fill={ROSE} />
      <path d="M0 0 C 9 -11 13 -15 13 -21 C 8 -19 4 -12 0 0 Z" fill={ROSE} />
      <path d="M0 0 C -15 -6 -20 -8 -23 -14 C -16 -14 -8 -7 0 0 Z" fill={BLUSH} />
      <path d="M0 0 C 15 -6 20 -8 23 -14 C 16 -14 8 -7 0 0 Z" fill={BLUSH} />
    </g>
  )
}

// Doric na haligi — walang base, nakatayo mismo sa stylobate, may
// fluting at echinus/abacus na kapitel.
function FacadeColumn({ cx, w }) {
  const hw = w / 2
  const top = 180
  const bottom = 476
  const L = cx - hw
  const R = cx + hw
  const flutes = [-0.66, -0.4, -0.13, 0.13, 0.4, 0.66].map((f) => cx + f * hw)
  return (
    <g>
      {/* fluted shaft */}
      <rect x={L} y={top} width={w} height={bottom - top} fill="url(#colShade)" stroke={OUT} strokeWidth="2.6" />
      {flutes.map((fx) => (
        <line key={fx} x1={fx} y1={top + 6} x2={fx} y2={bottom - 6} stroke="rgba(199,107,132,0.24)" strokeWidth="1.5" />
      ))}
      {/* necking groove */}
      <path d={`M${L} ${top + 5} h${w}`} stroke={OUT} strokeWidth="1.6" opacity="0.5" fill="none" />
      {/* echinus + abacus */}
      <path d={`M${L} ${top} L${L - 8} ${top - 12} L${R + 8} ${top - 12} L${R} ${top} Z`} fill="url(#colShade)" stroke={OUT} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x={L - 12} y={top - 24} width={w + 24} height={12} fill={CREAM} stroke={OUT} strokeWidth="2.6" />
    </g>
  )
}

export function MuseumFacade({ className = '' }) {
  const columns = [130, 250, 360, 540, 650, 770]
  const triglyphs = Array.from({ length: 15 }, (_, i) => Math.round(70 + i * (760 / 14)))
  const metopes = triglyphs.slice(0, -1).map((t, i) => (t + triglyphs[i + 1]) / 2)
  return (
    <svg className={className} viewBox="0 0 900 540" aria-hidden="true">
      <defs>
        <linearGradient id="pedi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0b7c4" />
          <stop offset="100%" stopColor="#e29aac" />
        </linearGradient>
        <linearGradient id="stoneWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdf3ea" />
          <stop offset="100%" stopColor="#efddd0" />
        </linearGradient>
        <linearGradient id="recess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cdb4a9" />
          <stop offset="55%" stopColor="#e2d0c4" />
          <stop offset="100%" stopColor="#ecdfd4" />
        </linearGradient>
        <linearGradient id="colShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e6d1c6" />
          <stop offset="18%" stopColor="#fbf1e9" />
          <stop offset="50%" stopColor="#fffdfa" />
          <stop offset="82%" stopColor="#f3e4da" />
          <stop offset="100%" stopColor="#e0c9bd" />
        </linearGradient>
      </defs>

      {/* ── cella wall sa likod ng kolonada ── */}
      <rect x="70" y="156" width="760" height="320" fill="url(#stoneWall)" stroke={OUT} strokeWidth="4" />
      {/* ashlar courses */}
      {[212, 268, 324, 380, 436].map((y) => (
        <line key={y} x1="76" y1={y} x2="824" y2={y} stroke="rgba(199,107,132,0.13)" strokeWidth="2" />
      ))}
      {/* gitnang pasukan — mas mababang recess na may pedimented na korona */}
      <rect x="380" y="250" width="140" height="226" fill="url(#recess)" />
      <rect x="380" y="250" width="140" height="16" fill="rgba(61,38,48,0.2)" />
      <path d="M366 250 L450 214 L534 250 Z" fill="url(#pedi)" stroke={OUT} strokeWidth="3" strokeLinejoin="round" />
      <rect x="364" y="248" width="172" height="12" fill={CREAM} stroke={OUT} strokeWidth="2.4" />

      {/* mga niche na may amphora relief sa pagitan ng gilid na haligi */}
      {[190, 710].map((nx) => (
        <g key={nx}>
          <path d={`M${nx - 26} 448 V320 a26 26 0 0 1 52 0 V448 Z`} fill="url(#recess)" stroke={OUT} strokeWidth="2.6" />
          <path d={`M${nx} 356 C ${nx - 15} 362 ${nx - 17} 392 ${nx - 8} 420 L${nx + 8} 420 C ${nx + 17} 392 ${nx + 15} 362 ${nx} 356 Z`} fill={BLUSH} stroke={OUT} strokeWidth="2.4" />
          <rect x={nx - 7} y="348" width="14" height="9" rx="3" fill={ROSE} stroke={OUT} strokeWidth="2.2" />
          <path d={`M${nx - 12} 368 q-8 5 -5 16`} fill="none" stroke={OUT} strokeWidth="2" />
          <path d={`M${nx + 12} 368 q8 5 5 16`} fill="none" stroke={OUT} strokeWidth="2" />
        </g>
      ))}

      {/* ── stylobate / malawak na marmol na hagdan ── */}
      <rect x="58" y="474" width="784" height="18" fill="#fdf3ea" stroke={OUT} strokeWidth="3" />
      <rect x="34" y="492" width="832" height="20" fill="#f7ead9" stroke={OUT} strokeWidth="3" />
      <rect x="10" y="512" width="880" height="28" fill="#f1e0cf" stroke={OUT} strokeWidth="3" />

      {/* ── hexastyle na kolonada ── */}
      {columns.map((cx) => (
        <FacadeColumn key={cx} cx={cx} w={46} />
      ))}

      {/* ── entablature: architrave + Doric frieze + cornice ── */}
      <rect x="56" y="138" width="788" height="18" fill={CREAM} stroke={OUT} strokeWidth="2.6" />
      <text
        x="450"
        y="152"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="21"
        fontWeight="700"
        letterSpacing="8"
        fill={GOLD}
      >
        LE PETIT MUSÉE
      </text>
      {/* frieze — triglyphs at metopes */}
      <rect x="56" y="116" width="788" height="22" fill="#fdf3ea" stroke={OUT} strokeWidth="2.6" />
      {metopes.filter((_, i) => i % 2 === 0).map((mx) => (
        <ArchRose key={`m-${mx}`} x={mx} y={127} r={4.5} />
      ))}
      {triglyphs.map((tx) => (
        <g key={`t-${tx}`}>
          <rect x={tx - 7} y="116" width="14" height="22" fill={BLUSH} stroke={OUT} strokeWidth="2.2" />
          <line x1={tx - 2.5} y1="119" x2={tx - 2.5} y2="135" stroke={DEEP} strokeWidth="1.6" />
          <line x1={tx + 2.5} y1="119" x2={tx + 2.5} y2="135" stroke={DEEP} strokeWidth="1.6" />
        </g>
      ))}
      {/* cornice overhang */}
      <rect x="44" y="102" width="812" height="16" rx="2" fill={CREAM} stroke={OUT} strokeWidth="4" />

      {/* ── pediment na may figural relief ── */}
      <path d="M44 104 L450 30 L856 104 Z" fill="url(#pedi)" stroke={OUT} strokeWidth="5" strokeLinejoin="round" />
      <path d="M74 103 L450 39 L826 103" fill="none" stroke={OUT} strokeWidth="2" opacity="0.3" />
      {/* tympanum figures (mababang relief na marmol) */}
      <g fill="#e7d0c6" stroke={DEEP} strokeWidth="1.6" opacity="0.9">
        {/* gitnang nakatayong pigura */}
        <circle cx="450" cy="56" r="9" />
        <path d="M438 100 L462 100 L458 72 Q450 64 442 72 Z" />
        {/* nakahilig na pigura sa magkabilang gilid */}
        <ellipse cx="356" cy="92" rx="30" ry="9" />
        <circle cx="330" cy="84" r="7" />
        <path d="M366 92 L384 92 L380 78 Z" />
        <ellipse cx="544" cy="92" rx="30" ry="9" />
        <circle cx="570" cy="84" r="7" />
        <path d="M516 92 L534 92 L520 78 Z" />
        {/* nakaupong pigura malapit sa mga sulok */}
        <circle cx="256" cy="80" r="6" />
        <path d="M247 100 L266 100 L262 84 Q256 79 251 84 Z" />
        <circle cx="644" cy="80" r="6" />
        <path d="M634 100 L653 100 L649 84 Q644 79 638 84 Z" />
      </g>
      {/* palmette acroteria */}
      <Palmette x={450} y={30} s={1.15} />
      <Palmette x={48} y={104} s={0.85} />
      <Palmette x={852} y={104} s={0.85} />
    </svg>
  )
}

// Amphora sa isang plinth — pandekorasyong Greek sa plaza.
export function GreekUrn({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 214" aria-hidden="true">
      {/* plinth */}
      <rect x="30" y="182" width="60" height="28" fill={CREAM} stroke={OUT} strokeWidth="3" />
      <rect x="24" y="172" width="72" height="12" fill="#f7ead9" stroke={OUT} strokeWidth="2.6" />
      {/* katawan ng amphora */}
      <path d="M60 60 C 34 72 30 122 46 162 Q60 178 74 162 C 90 122 86 72 60 60 Z" fill="#fdf3ea" stroke={OUT} strokeWidth="3" />
      {/* leeg + bibig */}
      <path d="M50 62 L45 42 Q60 34 75 42 L70 62 Z" fill={BLUSH} stroke={OUT} strokeWidth="3" />
      <rect x="42" y="32" width="36" height="12" rx="4" fill={ROSE} stroke={OUT} strokeWidth="3" />
      {/* mga hawakan */}
      <path d="M50 50 C 30 48 28 74 44 84" fill="none" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      <path d="M70 50 C 90 48 92 74 76 84" fill="none" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      {/* Greek key band + figure */}
      <path d="M40 98 h40 M40 146 h40" stroke={DEEP} strokeWidth="2" opacity="0.5" />
      <circle cx="60" cy="122" r="11" fill="none" stroke={DEEP} strokeWidth="2" opacity="0.55" />
    </svg>
  )
}

// Marmol na stele/plaque — pinindot para basahin ang sulat ng curator.
export function NoticeStele({ onOpen, className = '' }) {
  return (
    <svg
      className={`notice-stele ${className}`}
      viewBox="0 0 130 214"
      role="button"
      tabIndex={0}
      aria-label="Read the note from the curator"
      onClick={onOpen}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(e)}
    >
      {/* base */}
      <rect x="18" y="178" width="94" height="30" fill={CREAM} stroke={OUT} strokeWidth="3" />
      <rect x="26" y="168" width="78" height="12" fill="#f7ead9" stroke={OUT} strokeWidth="2.6" />
      {/* tablet */}
      <rect x="28" y="44" width="74" height="128" rx="4" fill="#fdf3ea" stroke={OUT} strokeWidth="3" />
      {/* munting pediment sa tuktok */}
      <path d="M23 44 L65 18 L107 44 Z" fill={BLUSH} stroke={OUT} strokeWidth="3" strokeLinejoin="round" />
      {/* mga linya ng inskripsyon */}
      {[64, 80, 96, 112, 128].map((y) => (
        <line key={y} x1="40" y1={y} x2="90" y2={y} stroke={DEEP} strokeWidth="2" opacity="0.38" />
      ))}
      {/* pusong selyo */}
      <path d="M65 150 c-4 -5 -11 -2 -11 3 c0 4 5 8 11 12 c6 -4 11 -8 11 -12 c0 -5 -7 -8 -11 -3 Z" fill={ROSE} stroke={OUT} strokeWidth="2" />
    </svg>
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
export function HangingSign({ text = 'Le Petit Musée', className = '' }) {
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
      {/* kuneho na sumisilip mula sa kaliwang gilid kapag hinover */}
      <g className="window-peek">
        <g transform="rotate(-10 10 118)">
          <ellipse cx="10" cy="118" rx="6" ry="15" fill={CREAM} stroke={OUT} strokeWidth="2.4" />
          <ellipse cx="10" cy="120" rx="3" ry="10" fill={BLUSH} />
        </g>
        <g transform="rotate(14 24 116)">
          <ellipse cx="24" cy="116" rx="6" ry="15" fill={CREAM} stroke={OUT} strokeWidth="2.4" />
          <ellipse cx="24" cy="118" rx="3" ry="10" fill={BLUSH} />
        </g>
        <circle cx="16" cy="146" r="19" fill={CREAM} stroke={OUT} strokeWidth="2.6" />
        <circle cx="10" cy="144" r="3" fill={INK} />
        <circle cx="11.2" cy="142.8" r="1.1" fill="#fff" />
        <circle cx="24" cy="144" r="3" fill={INK} />
        <circle cx="25.2" cy="142.8" r="1.1" fill="#fff" />
        <ellipse cx="6" cy="151" rx="3.6" ry="2.2" fill={ROSE} opacity="0.8" />
        <ellipse cx="27" cy="151" rx="3.6" ry="2.2" fill={ROSE} opacity="0.8" />
        <path d="M14.6 149 q2.4 -2 4.8 0 q-1.2 2.4 -2.4 2.4 q-1.2 0 -2.4 -2.4 Z" fill={DEEP} />
      </g>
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
      aria-label="Walk through the rose archway into the sculpture garden"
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
      {/* bunny hopping through — nasa labas na g ang transform para
          hindi ito ma-override ng CSS hop animation */}
      <g transform="translate(96 196) scale(0.5)">
        <g className="hop">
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
// Cute na motif sa panel ng pinto — bunny, kitty, o rosas.
function DoorMotif({ kind }) {
  if (kind === 'bunny') {
    return (
      <g stroke={WOOD_DEEP} strokeWidth="2.4" fill="none" opacity="0.85">
        <ellipse cx="69" cy="196" rx="4.5" ry="11" transform="rotate(-10 69 196)" />
        <ellipse cx="81" cy="196" rx="4.5" ry="11" transform="rotate(10 81 196)" />
        <circle cx="75" cy="215" r="12" />
        <circle cx="70.5" cy="213" r="1.4" fill={WOOD_DEEP} />
        <circle cx="79.5" cy="213" r="1.4" fill={WOOD_DEEP} />
        <path d="M72.5 219 q2.5 2.4 5 0" strokeLinecap="round" />
      </g>
    )
  }
  if (kind === 'kitty') {
    return (
      <g stroke={WOOD_DEEP} strokeWidth="2.4" fill="none" opacity="0.85">
        <path d="M62 206 L58 194 L70 199 Z" strokeLinejoin="round" />
        <path d="M88 206 L92 194 L80 199 Z" strokeLinejoin="round" />
        <ellipse cx="75" cy="213" rx="16" ry="12" />
        <circle cx="69" cy="211" r="1.4" fill={WOOD_DEEP} />
        <circle cx="81" cy="211" r="1.4" fill={WOOD_DEEP} />
        <path d="M55 211 l7 1 M55 218 l7 -1 M95 211 l-7 1 M95 218 l-7 -1" strokeLinecap="round" />
      </g>
    )
  }
  return (
    <g stroke={WOOD_DEEP} strokeWidth="2.4" fill="none" opacity="0.85">
      <circle cx="75" cy="210" r="13" />
      <path d="M75 210 m-7 0 a7 7 0 1 1 12.7 4.2 a4.8 4.8 0 1 0 -8.4 -4.2" strokeLinecap="round" />
      <path d="M64 222 q5 4 11 3 M86 222 q-5 4 -11 3" strokeLinecap="round" />
    </g>
  )
}

export function ExitDoor({
  onExit,
  label = 'to the garden',
  className = '',
  open = false,
  preview = null,
  motif = 'rose',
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
            {/* cute na motif sa ibabang panel */}
            <DoorMotif kind={motif} />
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
