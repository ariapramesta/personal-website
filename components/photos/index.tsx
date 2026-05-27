export function NewsphotoOne() {
  return (
    <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <defs>
        <filter id="grain1">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended" />
          <feComponentTransfer in="blended">
            <feFuncR type="linear" slope="1.1" intercept="-0.05" />
            <feFuncG type="linear" slope="1.1" intercept="-0.05" />
            <feFuncB type="linear" slope="1.1" intercept="-0.05" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g filter="url(#grain1)">
        <rect width="320" height="220" fill="#d4cfc7" />
        <rect x="0" y="0" width="320" height="90" fill="#b8b3aa" />
        <rect x="20" y="50" width="40" height="170" fill="#3a3530" />
        <rect x="55" y="70" width="25" height="150" fill="#4a4540" />
        <rect x="75" y="40" width="50" height="180" fill="#2a2520" />
        <rect x="120" y="65" width="30" height="155" fill="#3a3530" />
        <rect x="145" y="55" width="45" height="165" fill="#1e1a16" />
        <rect x="185" y="75" width="28" height="145" fill="#4a4540" />
        <rect x="208" y="45" width="55" height="175" fill="#2a2520" />
        <rect x="258" y="68" width="35" height="152" fill="#3a3530" />
        <rect x="288" y="80" width="32" height="140" fill="#4a4540" />
        {[30, 50, 70].map((y) =>
          [25, 35].map((x) => (
            <rect key={`w1-${x}-${y}`} x={x} y={y} width="6" height="5" fill="#c8c2b8" />
          ))
        )}
        {[60, 80, 100].map((y) =>
          [80, 92, 104].map((x) => (
            <rect key={`w2-${x}-${y}`} x={x} y={y} width="7" height="5" fill="#b0aaa0" />
          ))
        )}
        {[58, 72, 86, 100].map((y) =>
          [150, 162, 174].map((x) => (
            <rect key={`w3-${x}-${y}`} x={x} y={y} width="6" height="5" fill="#c8c2b8" />
          ))
        )}
        {[48, 65, 82, 99].map((y) =>
          [213, 226, 239, 252].map((x) => (
            <rect key={`w4-${x}-${y}`} x={x} y={y} width="6" height="5" fill="#b0aaa0" />
          ))
        )}
        <rect x="0" y="185" width="320" height="35" fill="#1a1612" />
        <rect x="100" y="110" width="3" height="75" fill="#5a5550" />
        <ellipse cx="101" cy="108" rx="12" ry="4" fill="#5a5550" />
        <ellipse cx="101" cy="107" rx="6" ry="2" fill="#c8c2b8" />
      </g>
    </svg>
  );
}

export function NewsphotoTwo() {
  return (
    <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <defs>
        <filter id="grain2">
          <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended" />
          <feComponentTransfer in="blended">
            <feFuncR type="linear" slope="1.15" intercept="-0.08" />
            <feFuncG type="linear" slope="1.15" intercept="-0.08" />
            <feFuncB type="linear" slope="1.15" intercept="-0.08" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g filter="url(#grain2)">
        <rect width="320" height="220" fill="#ccc7be" />
        <rect x="0" y="130" width="320" height="90" fill="#a8a39a" />
        <rect x="30" y="130" width="260" height="12" fill="#8a8580" rx="1" />
        <rect x="60" y="85" width="90" height="55" fill="#2a2520" rx="2" />
        <rect x="62" y="87" width="86" height="51" fill="#e8e3da" rx="1" />
        {[95, 105, 115, 120, 125].map((y, i) => (
          <rect key={`line-${i}`} x="68" y={y} width={50 + i * 4} height="1.5" fill="#9a9590" />
        ))}
        <rect x="68" y="100" width="30" height="6" fill="#3a3530" rx="0.5" />
        <ellipse cx="185" cy="122" rx="14" ry="10" fill="#1a1510" />
        <ellipse cx="185" cy="119" rx="10" ry="7" fill="#0a0500" />
        <line x1="185" y1="95" x2="210" y2="60" stroke="#c8c2b8" strokeWidth="1.5" />
        <path d="M 210 60 Q 220 50 215 65 Q 205 70 200 75" fill="#d4cfc7" stroke="none" />
        <rect x="230" y="105" width="28" height="22" fill="#e8e3da" rx="2" />
        <ellipse cx="244" cy="105" rx="14" ry="4" fill="#d4cfc7" />
        <ellipse cx="244" cy="105" rx="10" ry="3" fill="#7a6a50" />
        <path d="M 258 112 Q 265 112 265 118 Q 265 124 258 124" fill="none" stroke="#d4cfc7" strokeWidth="2" />
        <rect x="240" y="0" width="60" height="90" fill="#d4cfc7" opacity="0.6" />
        <line x1="270" y1="0" x2="270" y2="90" stroke="#b0aaa0" strokeWidth="1" />
        <line x1="240" y1="45" x2="300" y2="45" stroke="#b0aaa0" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function NewsphotoThree() {
  return (
    <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <defs>
        <filter id="grain3">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended" />
          <feComponentTransfer in="blended">
            <feFuncR type="linear" slope="1.2" intercept="-0.1" />
            <feFuncG type="linear" slope="1.2" intercept="-0.1" />
            <feFuncB type="linear" slope="1.2" intercept="-0.1" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g filter="url(#grain3)">
        <rect width="320" height="220" fill="#c8c3ba" />
        <rect x="0" y="140" width="320" height="80" fill="#5a5550" />
        <rect x="40" y="80" width="100" height="90" fill="#3a3530" rx="2" />
        <rect x="45" y="85" width="90" height="60" fill="#2a2520" rx="1" />
        <rect x="43" y="88" width="94" height="8" fill="#4a4540" rx="4" />
        <rect x="43" y="100" width="94" height="8" fill="#3a3530" rx="4" />
        <rect x="43" y="112" width="94" height="8" fill="#4a4540" rx="4" />
        <rect x="140" y="100" width="80" height="4" fill="#e8e3da" />
        <rect x="140" y="106" width="80" height="4" fill="#ddd8cf" />
        <rect x="140" y="112" width="80" height="4" fill="#e8e3da" />
        {[0, 4, 8, 12, 16].map((i) => (
          <rect key={`paper-${i}`} x={220 + i * 0.5} y={125 - i} width="60" height="40" fill="#e8e3da" rx="0.5" />
        ))}
        {[0, 4, 8, 12].map((i) => (
          <rect key={`rule-${i}`} x={222 + i * 0.5} y={130 - i} width="50" height="1.5" fill="#b0aaa0" />
        ))}
        {[60, 160, 260].map((x) => (
          <g key={`light-${x}`}>
            <line x1={x} y1="0" x2={x} y2="30" stroke="#8a8580" strokeWidth="1" />
            <ellipse cx={x} cy="32" rx="8" ry="4" fill="#c8c2b8" />
          </g>
        ))}
        <ellipse cx="180" cy="95" rx="12" ry="12" fill="#1a1510" />
        <rect x="168" y="107" width="24" height="33" fill="#1a1510" rx="2" />
      </g>
    </svg>
  );
}

export function NewsphotoFour() {
  return (
    <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <defs>
        <filter id="grain4">
          <feTurbulence type="fractalNoise" baseFrequency="0.70" numOctaves="4" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended" />
          <feComponentTransfer in="blended">
            <feFuncR type="linear" slope="1.1" intercept="-0.06" />
            <feFuncG type="linear" slope="1.1" intercept="-0.06" />
            <feFuncB type="linear" slope="1.1" intercept="-0.06" />
          </feComponentTransfer>
        </filter>
      </defs>
      <g filter="url(#grain4)">
        <rect width="320" height="220" fill="#d0cbc2" />
        <polygon points="0,0 320,0 260,220 60,220" fill="#b8b3aa" />
        <polygon points="60,0 260,0 220,220 100,220" fill="#a8a39a" />
        <polygon points="100,0 220,0 195,220 125,220" fill="#989390" />
        {[30, 110, 190, 260].map((x, i) => (
          <g key={`door-${i}`}>
            <rect x={x} y={20 + i * 3} width={38 - i * 2} height={80 - i * 4} fill="#3a3530" rx="1" />
            <rect x={x + 2} y={22 + i * 3} width={34 - i * 2} height={76 - i * 4} fill="#2a2520" rx="0.5" />
            <circle cx={x + 32 - i * 2} cy={60 + i} r="2" fill="#8a8580" />
          </g>
        ))}
        <rect x="0" y="180" width="320" height="40" fill="#5a5550" opacity="0.5" />
        <ellipse cx="160" cy="115" rx="7" ry="7" fill="#1a1510" />
        <rect x="154" y="122" width="14" height="20" fill="#1a1510" rx="1" />
        <polygon points="145,0 175,0 185,110 135,110" fill="#e8e3da" opacity="0.15" />
      </g>
    </svg>
  );
}
