// Cute cartoon SVG decorations — bunnies, a kawaii kitty, bows, flowers, at iba pa 🌷

export function Bunny({ size = 96, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="cartoon bunny"
    >
      <ellipse cx="24" cy="14" rx="6" ry="13" fill="#fff" stroke="#d94f7e" strokeWidth="2.5" />
      <ellipse cx="24" cy="15" rx="3" ry="9" fill="#ffd6e0" />
      <ellipse cx="40" cy="14" rx="6" ry="13" fill="#fff" stroke="#d94f7e" strokeWidth="2.5" />
      <ellipse cx="40" cy="15" rx="3" ry="9" fill="#ffd6e0" />
      <circle cx="32" cy="38" r="20" fill="#fff" stroke="#d94f7e" strokeWidth="2.5" />
      <circle cx="25" cy="36" r="2.5" fill="#5b3a44" />
      <circle cx="39" cy="36" r="2.5" fill="#5b3a44" />
      <ellipse cx="20" cy="43" rx="3.5" ry="2" fill="#ffb6c9" />
      <ellipse cx="44" cy="43" rx="3.5" ry="2" fill="#ffb6c9" />
      <path d="M29 43 q3 3 6 0" stroke="#5b3a44" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="32" cy="41" rx="2" ry="1.5" fill="#f06292" />
    </svg>
  )
}

export function Kitty({ size = 96, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 72 64"
      role="img"
      aria-label="kawaii kitty with a pink bow"
    >
      <path
        d="M14 22 L8 6 L26 13 Z"
        fill="#fff"
        stroke="#d94f7e"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M58 22 L64 6 L46 13 Z"
        fill="#fff"
        stroke="#d94f7e"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M13 18 L11 11 L19 14 Z" fill="#ffb6c9" />
      <path d="M59 18 L61 11 L53 14 Z" fill="#ffb6c9" />
      <ellipse cx="36" cy="38" rx="26" ry="22" fill="#fff" stroke="#d94f7e" strokeWidth="2.5" />
      {/* bow */}
      <g transform="translate(52 12) rotate(15)">
        <ellipse cx="-7" cy="0" rx="7" ry="5.5" fill="#f06292" stroke="#d94f7e" strokeWidth="2" />
        <ellipse cx="7" cy="0" rx="7" ry="5.5" fill="#f06292" stroke="#d94f7e" strokeWidth="2" />
        <circle cx="0" cy="0" r="3.5" fill="#ffb6c9" stroke="#d94f7e" strokeWidth="2" />
      </g>
      <circle cx="27" cy="37" r="2.6" fill="#5b3a44" />
      <circle cx="45" cy="37" r="2.6" fill="#5b3a44" />
      <ellipse cx="21" cy="44" rx="3.5" ry="2" fill="#ffb6c9" />
      <ellipse cx="51" cy="44" rx="3.5" ry="2" fill="#ffb6c9" />
      <ellipse cx="36" cy="42" rx="2.4" ry="1.8" fill="#f6b73c" />
      <path d="M33 46 q3 3 6 0" stroke="#5b3a44" strokeWidth="2" fill="none" strokeLinecap="round" />
      <g stroke="#d94f7e" strokeWidth="1.8" strokeLinecap="round">
        <path d="M6 36 L16 38" />
        <path d="M6 44 L16 43" />
        <path d="M66 36 L56 38" />
        <path d="M66 44 L56 43" />
      </g>
    </svg>
  )
}

export function Bow({ size = 40, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 0.6} viewBox="0 0 40 24" aria-hidden="true">
      <ellipse cx="11" cy="12" rx="10" ry="8" fill="#f06292" stroke="#d94f7e" strokeWidth="2" />
      <ellipse cx="29" cy="12" rx="10" ry="8" fill="#f06292" stroke="#d94f7e" strokeWidth="2" />
      <circle cx="20" cy="12" r="5" fill="#ffb6c9" stroke="#d94f7e" strokeWidth="2" />
    </svg>
  )
}

export function Flower({ size = 36, petal = '#ffb6c9', className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="18"
          cy="8"
          rx="5.5"
          ry="8"
          fill={petal}
          stroke="#d94f7e"
          strokeWidth="1.5"
          transform={`rotate(${deg} 18 18)`}
        />
      ))}
      <circle cx="18" cy="18" r="5.5" fill="#f6b73c" stroke="#d94f7e" strokeWidth="1.5" />
    </svg>
  )
}

export function PicketFence({ className = '' }) {
  const pickets = Array.from({ length: 24 }, (_, i) => i * 42 + 6)
  return (
    <svg
      className={className}
      viewBox="0 0 1000 70"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      {pickets.map((x) => (
        <path
          key={x}
          d={`M${x} 70 V22 L${x + 13} 8 L${x + 26} 22 V70 Z`}
          fill="#fff"
          stroke="#e8a2b8"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      ))}
      <rect x="0" y="30" width="1000" height="9" rx="4" fill="#ffd6e0" stroke="#e8a2b8" strokeWidth="2" />
      <rect x="0" y="52" width="1000" height="9" rx="4" fill="#ffd6e0" stroke="#e8a2b8" strokeWidth="2" />
    </svg>
  )
}

export function Sparkle({ size = 18, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M10 0 L12.2 7.8 L20 10 L12.2 12.2 L10 20 L7.8 12.2 L0 10 L7.8 7.8 Z"
        fill="#f6b73c"
      />
    </svg>
  )
}

export function Strawberry({ size = 34, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 34 34" aria-hidden="true">
      <path
        d="M17 31 C8 26 5 19 6 13 C7 9 12 8 17 10 C22 8 27 9 28 13 C29 19 26 26 17 31 Z"
        fill="#f2607a"
        stroke="#d94f7e"
        strokeWidth="2"
      />
      <path d="M17 10 C15 6 13 5 10 4 C14 3 16 4 17 6 C18 4 20 3 24 4 C21 5 19 6 17 10 Z" fill="#7fb069" stroke="#5e8c4f" strokeWidth="1.5" />
      {[
        [12, 16],
        [17, 15],
        [22, 16],
        [14, 22],
        [20, 22],
        [17, 27],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill="#ffe4ec" />
      ))}
    </svg>
  )
}

export function Heart({ size = 20, fill = '#f06292', className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 22" aria-hidden="true">
      <path
        d="M12 21 C4 15 1 10 1 6.5 C1 3.4 3.4 1 6.5 1 C8.7 1 10.9 2.3 12 4.3 C13.1 2.3 15.3 1 17.5 1 C20.6 1 23 3.4 23 6.5 C23 10 20 15 12 21 Z"
        fill={fill}
        stroke="#d94f7e"
        strokeWidth="1.5"
      />
    </svg>
  )
}
