import { SecondaryDiagramsBelow } from './SecondaryDiagrams'

function HandDiagram() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <rect x="8" y="8" width="304" height="184" fill="#F7EFD4" stroke="#1A1614" strokeWidth="2" strokeDasharray="4 3" />
      {/* Palm */}
      <path
        d="M110 160 C95 120 90 80 105 50 C115 30 140 25 160 35 C180 25 205 30 215 50 C230 80 225 120 210 160 Z"
        fill="#D8342A"
        stroke="#1A1614"
        strokeWidth="2.5"
      />
      {/* Fingers */}
      <ellipse cx="120" cy="28" rx="10" ry="22" fill="#D8342A" stroke="#1A1614" strokeWidth="2" />
      <ellipse cx="145" cy="18" rx="10" ry="24" fill="#D8342A" stroke="#1A1614" strokeWidth="2" />
      <ellipse cx="170" cy="16" rx="10" ry="24" fill="#D8342A" stroke="#1A1614" strokeWidth="2" />
      <ellipse cx="195" cy="24" rx="10" ry="22" fill="#D8342A" stroke="#1A1614" strokeWidth="2" />
      <ellipse cx="220" cy="55" rx="12" ry="20" fill="#D8342A" stroke="#1A1614" strokeWidth="2" transform="rotate(25 220 55)" />
      {/* Setae */}
      {Array.from({ length: 18 }).map((_, i) => {
        const x = 120 + (i % 6) * 14
        const y = 70 + Math.floor(i / 6) * 22
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={x - 3} y2={y - 10} stroke="#1A1614" strokeWidth="1" />
            <line x1={x} y1={y} x2={x + 2} y2={y - 11} stroke="#1A1614" strokeWidth="1" />
            <line x1={x} y1={y} x2={x + 5} y2={y - 8} stroke="#1A1614" strokeWidth="1" />
            <circle cx={x} cy={y} r="1.5" fill="#E9B840" />
          </g>
        )
      })}
      {/* Labels */}
      <line x1="240" y1="60" x2="280" y2="40" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="282" y="38" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">SETAE</text>
      <line x1="100" y1="100" x2="50" y2="80" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="20" y="76" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">SPATULAE</text>
      <text x="16" y="188" fontFamily="Special Elite, monospace" fontSize="8" fill="#8B7355" letterSpacing="1">FIG. 1 · PALMAR SURFACE</text>
    </svg>
  )
}

function EyeDiagram() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <rect x="8" y="8" width="304" height="184" fill="#F7EFD4" stroke="#1A1614" strokeWidth="2" strokeDasharray="4 3" />
      <ellipse cx="150" cy="100" rx="70" ry="55" fill="#F1E6C7" stroke="#1A1614" strokeWidth="2.5" />
      <circle cx="150" cy="100" r="32" fill="#2C4A6B" stroke="#1A1614" strokeWidth="2" />
      <circle cx="150" cy="100" r="16" fill="#1A1614" />
      <circle cx="142" cy="92" r="5" fill="#F1E6C7" opacity="0.7" />
      {/* Retina arc */}
      <path d="M90 100 A60 45 0 0 0 210 100" fill="none" stroke="#D8342A" strokeWidth="3" opacity="0.7" />
      {/* Peripheral markers */}
      <circle cx="95" cy="70" r="6" fill="#E9B840" stroke="#1A1614" strokeWidth="1.5" />
      <circle cx="95" cy="130" r="6" fill="#E9B840" stroke="#1A1614" strokeWidth="1.5" />
      <circle cx="205" cy="70" r="6" fill="#E9B840" stroke="#1A1614" strokeWidth="1.5" />
      <circle cx="205" cy="130" r="6" fill="#E9B840" stroke="#1A1614" strokeWidth="1.5" />
      <line x1="220" y1="70" x2="260" y2="50" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="262" y="48" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">MOTION RODS</text>
      <line x1="150" y1="132" x2="150" y2="165" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="118" y="178" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">EXPANDED FIELD</text>
      <text x="16" y="188" fontFamily="Special Elite, monospace" fontSize="8" fill="#8B7355" letterSpacing="1">FIG. B · OCULAR CROSS-SECTION</text>
    </svg>
  )
}

function WristDiagram() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <rect x="8" y="8" width="304" height="184" fill="#F7EFD4" stroke="#1A1614" strokeWidth="2" strokeDasharray="4 3" />
      {/* Forearm */}
      <path d="M40 70 C80 50 160 50 220 70 L240 130 C180 150 100 150 50 130 Z" fill="#D8342A" stroke="#1A1614" strokeWidth="2.5" />
      {/* Gland */}
      <ellipse cx="140" cy="100" rx="28" ry="22" fill="#E9B840" stroke="#1A1614" strokeWidth="2" />
      <ellipse cx="140" cy="100" rx="16" ry="12" fill="#F1E6C7" stroke="#1A1614" strokeWidth="1.5" />
      {/* Ducts */}
      <path d="M165 100 C190 95 210 90 235 85" fill="none" stroke="#2C4A6B" strokeWidth="2.5" />
      <path d="M165 105 C195 110 215 115 240 120" fill="none" stroke="#2C4A6B" strokeWidth="2.5" />
      {/* Web strands */}
      <path d="M240 85 Q270 70 295 55" fill="none" stroke="#1A1614" strokeWidth="1.5" strokeDasharray="3 2" />
      <path d="M242 120 Q275 130 298 145" fill="none" stroke="#1A1614" strokeWidth="1.5" strokeDasharray="3 2" />
      <line x1="140" y1="78" x2="140" y2="40" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="105" y="34" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">SILK GLAND</text>
      <line x1="210" y1="90" x2="210" y2="55" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="185" y="50" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">DUCT</text>
      <text x="16" y="188" fontFamily="Special Elite, monospace" fontSize="8" fill="#8B7355" letterSpacing="1">FIG. C · FOREARM GLAND</text>
    </svg>
  )
}

function BrainDiagram() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <rect x="8" y="8" width="304" height="184" fill="#F7EFD4" stroke="#1A1614" strokeWidth="2" strokeDasharray="4 3" />
      <path
        d="M100 120 C90 90 100 55 140 45 C160 30 200 30 220 50 C250 55 260 90 245 120 C250 145 220 160 180 155 C140 160 105 145 100 120 Z"
        fill="#D8342A"
        stroke="#1A1614"
        strokeWidth="2.5"
      />
      <path d="M140 70 Q160 55 185 65 Q200 80 180 95 Q155 105 140 90 Z" fill="#E9B840" stroke="#1A1614" strokeWidth="1.5" />
      {/* Neural pathways */}
      <path d="M160 100 L160 175" fill="none" stroke="#2C4A6B" strokeWidth="2" />
      <path d="M160 130 L120 160" fill="none" stroke="#2C4A6B" strokeWidth="1.5" />
      <path d="M160 130 L200 155" fill="none" stroke="#2C4A6B" strokeWidth="1.5" />
      <circle cx="160" cy="100" r="4" fill="#E9B840" stroke="#1A1614" />
      <circle cx="120" cy="160" r="3" fill="#E9B840" stroke="#1A1614" />
      <circle cx="200" cy="155" r="3" fill="#E9B840" stroke="#1A1614" />
      <line x1="200" y1="70" x2="260" y2="45" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="262" y="42" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">SENSORY CORTEX</text>
      <line x1="120" y1="160" x2="60" y2="170" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="16" y="174" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">TRICHOBOTHRIA</text>
      <text x="16" y="188" fontFamily="Special Elite, monospace" fontSize="8" fill="#8B7355" letterSpacing="1">FIG. D · THREAT PATHWAYS</text>
    </svg>
  )
}

function MuscleDiagram() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <rect x="8" y="8" width="304" height="184" fill="#F7EFD4" stroke="#1A1614" strokeWidth="2" strokeDasharray="4 3" />
      {/* Fiber bundle */}
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx={110 + i * 28}
          cy="100"
          rx="18"
          ry="55"
          fill={i % 2 === 0 ? '#D8342A' : '#A03B2C'}
          stroke="#1A1614"
          strokeWidth="2"
          opacity="0.9"
        />
      ))}
      {/* Cross section inset */}
      <circle cx="260" cy="70" r="35" fill="#F1E6C7" stroke="#1A1614" strokeWidth="2" />
      <circle cx="260" cy="70" r="12" fill="#E9B840" stroke="#1A1614" strokeWidth="1.5" />
      <circle cx="248" cy="60" r="6" fill="#D8342A" stroke="#1A1614" strokeWidth="1" />
      <circle cx="272" cy="62" r="5" fill="#D8342A" stroke="#1A1614" strokeWidth="1" />
      <circle cx="250" cy="80" r="5" fill="#2C4A6B" stroke="#1A1614" strokeWidth="1" />
      <circle cx="270" cy="82" r="6" fill="#2C4A6B" stroke="#1A1614" strokeWidth="1" />
      <line x1="225" y1="70" x2="195" y2="70" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="130" y="40" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">MYOFIBRILS</text>
      <line x1="260" y1="105" x2="260" y2="140" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="220" y="154" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">MITOCHONDRIA</text>
      <text x="16" y="188" fontFamily="Special Elite, monospace" fontSize="8" fill="#8B7355" letterSpacing="1">FIG. E · MUSCLE FIBER</text>
    </svg>
  )
}

function DnaDiagram() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <rect x="8" y="8" width="304" height="184" fill="#F7EFD4" stroke="#1A1614" strokeWidth="2" strokeDasharray="4 3" />
      {/* Double helix */}
      {Array.from({ length: 8 }).map((_, i) => {
        const y = 30 + i * 18
        const offset = Math.sin(i * 0.9) * 30
        return (
          <g key={i}>
            <circle cx={140 + offset} cy={y} r="6" fill="#D8342A" stroke="#1A1614" strokeWidth="1.5" />
            <circle cx={180 - offset} cy={y} r="6" fill="#2C4A6B" stroke="#1A1614" strokeWidth="1.5" />
            <line x1={140 + offset} y1={y} x2={180 - offset} y2={y} stroke="#E9B840" strokeWidth="2" />
          </g>
        )
      })}
      {/* Mutation highlight */}
      <circle cx="170" cy="84" r="18" fill="none" stroke="#A03B2C" strokeWidth="2" strokeDasharray="3 2" />
      <line x1="188" y1="84" x2="240" y2="60" stroke="#A03B2C" strokeWidth="1.2" />
      <text x="242" y="58" fontFamily="Special Elite, monospace" fontSize="9" fill="#A03B2C">MUTATION SITE</text>
      <line x1="110" y1="120" x2="60" y2="140" stroke="#2C4A6B" strokeWidth="1.2" />
      <text x="16" y="144" fontFamily="Special Elite, monospace" fontSize="9" fill="#2C4A6B">mRNA</text>
      <text x="16" y="188" fontFamily="Special Elite, monospace" fontSize="8" fill="#8B7355" letterSpacing="1">FIG. F · GENETIC EXPRESSION</text>
    </svg>
  )
}

const diagrams = {
  hand: HandDiagram,
  eye: EyeDiagram,
  wrist: WristDiagram,
  brain: BrainDiagram,
  muscle: MuscleDiagram,
  dna: DnaDiagram,
}

export default function SystemDiagram({ type, systemId, secondaryTypes = [] }) {
  const Diagram = diagrams[type] || HandDiagram

  const belowType = systemId === 1 ? 'footComparison'
    : systemId === 5 ? 'strengthRatios'
    : secondaryTypes[0]

  return (
    <div className="relative w-full overflow-hidden">
      <div className="relative h-[180px] w-full sm:h-[200px]">
        <Diagram />
        <div className="pointer-events-none absolute inset-0 translate-x-[1px] translate-y-[1px] opacity-20 mix-blend-multiply">
          <div className="h-full w-full bg-[#2C4A6B]/10" />
        </div>
      </div>
      {belowType && belowType !== 'vanderWaals' && belowType !== 'squareCubeLaw' && (
        <SecondaryDiagramsBelow types={[belowType]} />
      )}
    </div>
  )
}
