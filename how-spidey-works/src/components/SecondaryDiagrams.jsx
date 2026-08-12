function FigCaption({ label, desc }) {
  return (
    <p className="mt-1 font-mono-zine text-[8px] tracking-[0.12em] text-[var(--halftone)]">
      {label} · {desc}
    </p>
  )
}

function WobblyRect({ x, y, w, h, ...props }) {
  const jitter = (n) => n + (Math.sin(n * 2.1) * 0.8)
  return (
    <rect
      x={jitter(x)}
      y={jitter(y)}
      width={w}
      height={h}
      {...props}
    />
  )
}

function FootComparisonDiagram() {
  return (
    <div className="mt-3">
      <svg viewBox="0 0 320 90" className="h-auto w-full" aria-hidden="true">
        <WobblyRect x="4" y="4" width="312" height="82" fill="#F7EFD4" stroke="#1A1614" strokeWidth="1.5" strokeDasharray="3 2" />
        {/* Spider foot */}
        <ellipse cx="55" cy="45" rx="28" ry="18" fill="#D8342A" stroke="#1A1614" strokeWidth="1.8" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={40 + i * 4} y1="38" x2={38 + i * 4} y2="28" stroke="#1A1614" strokeWidth="0.8" />
        ))}
        <text x="55" y="72" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="7" fill="#2C4A6B">SPIDER</text>
        {/* Gecko foot */}
        <ellipse cx="160" cy="45" rx="30" ry="20" fill="#2C4A6B" stroke="#1A1614" strokeWidth="1.8" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={142 + (i % 6) * 5} y1={38 + Math.floor(i / 6) * 8} x2={140 + (i % 6) * 5} y2={30 + Math.floor(i / 6) * 8} stroke="#1A1614" strokeWidth="0.6" />
        ))}
        <text x="160" y="72" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="7" fill="#2C4A6B">GECKO</text>
        {/* Human hand */}
        <path d="M230 55 C225 35 235 22 250 20 C265 18 275 30 272 48 C270 58 255 62 240 58 Z" fill="#E8D9A8" stroke="#1A1614" strokeWidth="1.8" />
        <text x="250" y="72" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="7" fill="#2C4A6B">HUMAN</text>
        {/* Crosshatch shadow */}
        <path d="M20 60 L35 75 M25 60 L40 75" stroke="#8B7355" strokeWidth="0.5" opacity="0.4" />
      </svg>
      <FigCaption label="FIG. B" desc="setae density comparison" />
    </div>
  )
}

function VanderWaalsDiagram() {
  return (
    <div className="my-4 inline-block max-w-[200px]" style={{ transform: 'rotate(-0.5deg)' }}>
      <svg viewBox="0 0 180 70" className="h-auto w-full" aria-hidden="true">
        <rect x="2" y="2" width="176" height="66" fill="#F7EFD4" stroke="#1A1614" strokeWidth="1.2" />
        <circle cx="50" cy="35" r="12" fill="#D8342A" stroke="#1A1614" strokeWidth="1.2" opacity="0.8" />
        <circle cx="78" cy="35" r="12" fill="#2C4A6B" stroke="#1A1614" strokeWidth="1.2" opacity="0.8" />
        <path d="M62 35 L66 35" stroke="#E9B840" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="95" y="30" fontFamily="Special Elite, monospace" fontSize="6" fill="#2C4A6B">WEAK</text>
        <text x="95" y="40" fontFamily="Special Elite, monospace" fontSize="6" fill="#2C4A6B">ATTRACTION</text>
        <line x1="30" y1="55" x2="45" y2="68" stroke="#8B7355" strokeWidth="0.5" opacity="0.5" />
        <line x1="35" y1="55" x2="50" y2="68" stroke="#8B7355" strokeWidth="0.5" opacity="0.5" />
      </svg>
      <FigCaption label="FIG. C" desc="van der Waals forces" />
    </div>
  )
}

function EightEyeLayoutDiagram() {
  return (
    <div className="mt-3">
      <svg viewBox="0 0 320 80" className="h-auto w-full" aria-hidden="true">
        <rect x="4" y="4" width="312" height="72" fill="#F7EFD4" stroke="#1A1614" strokeWidth="1.5" strokeDasharray="3 2" />
        <ellipse cx="160" cy="40" rx="45" ry="28" fill="#D8342A" stroke="#1A1614" strokeWidth="1.8" />
        <circle cx="145" cy="35" r="8" fill="#F1E6C7" stroke="#1A1614" strokeWidth="1.2" />
        <circle cx="175" cy="35" r="8" fill="#F1E6C7" stroke="#1A1614" strokeWidth="1.2" />
        <circle cx="130" cy="42" r="4" fill="#E9B840" stroke="#1A1614" strokeWidth="1" />
        <circle cx="190" cy="42" r="4" fill="#E9B840" stroke="#1A1614" strokeWidth="1" />
        <circle cx="125" cy="30" r="3" fill="#2C4A6B" stroke="#1A1614" strokeWidth="0.8" />
        <circle cx="195" cy="30" r="3" fill="#2C4A6B" stroke="#1A1614" strokeWidth="0.8" />
        <circle cx="140" cy="52" r="3" fill="#2C4A6B" stroke="#1A1614" strokeWidth="0.8" />
        <circle cx="180" cy="52" r="3" fill="#2C4A6B" stroke="#1A1614" strokeWidth="0.8" />
        <text x="145" y="38" fontFamily="Special Elite, monospace" fontSize="5" fill="#1A1614">PRINCIPAL</text>
      </svg>
      <FigCaption label="FIG. B" desc="eight-eye arrangement" />
    </div>
  )
}

function SilkTypesDiagram() {
  return (
    <div className="mt-3">
      <svg viewBox="0 0 320 70" className="h-auto w-full" aria-hidden="true">
        <rect x="4" y="4" width="312" height="62" fill="#F7EFD4" stroke="#1A1614" strokeWidth="1.5" strokeDasharray="3 2" />
        {['DRAGLINE', 'CAPTURE', 'EGG SAC'].map((label, i) => (
          <g key={label} transform={`translate(${40 + i * 95}, 20)`}>
            <ellipse cx="0" cy="15" rx="22" ry="12" fill={i === 1 ? '#E9B840' : '#D8342A'} stroke="#1A1614" strokeWidth="1.5" />
            <path d="M22 15 Q40 10 55 5" fill="none" stroke="#1A1614" strokeWidth="1.2" strokeDasharray="2 2" />
            <text x="0" y="38" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="6" fill="#2C4A6B">{label}</text>
          </g>
        ))}
      </svg>
      <FigCaption label="FIG. B" desc="silk gland types" />
    </div>
  )
}

function VibrationWaveDiagram() {
  return (
    <div className="mt-3">
      <svg viewBox="0 0 320 70" className="h-auto w-full" aria-hidden="true">
        <rect x="4" y="4" width="312" height="62" fill="#F7EFD4" stroke="#1A1614" strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="M20 35 Q35 20 50 35 T80 35 T110 35 T140 35" fill="none" stroke="#2C4A6B" strokeWidth="1.8" />
        <line x1="160" y1="20" x2="160" y2="50" stroke="#D8342A" strokeWidth="1.5" strokeDasharray="2 2" />
        <text x="170" y="38" fontFamily="Special Elite, monospace" fontSize="7" fill="#2C4A6B">TRICOBOTHRIA</text>
        <circle cx="240" cy="35" r="8" fill="#E9B840" stroke="#1A1614" strokeWidth="1.2" />
        <text x="240" y="55" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="6" fill="#2C4A6B">FLY WINGBEAT</text>
      </svg>
      <FigCaption label="FIG. B" desc="vibration detection" />
    </div>
  )
}

function StrengthRatiosDiagram() {
  return (
    <div className="mt-3">
      <svg viewBox="0 0 320 90" className="h-auto w-full" aria-hidden="true">
        <rect x="4" y="4" width="312" height="82" fill="#F7EFD4" stroke="#1A1614" strokeWidth="1.5" strokeDasharray="3 2" />
        {[
          { label: 'ANT', ratio: '50×', w: 120 },
          { label: 'SPIDER', ratio: '8×', w: 70 },
          { label: 'BEETLE', ratio: '15×', w: 90 },
        ].map((item, i) => (
          <g key={item.label} transform={`translate(${30 + i * 95}, 18)`}>
            <rect x="0" y="0" width="70" height="45" fill="none" stroke="#1A1614" strokeWidth="1.2" />
            <rect x="4" y="30" width={item.w * 0.45} height="10" fill="#D8342A" stroke="#1A1614" strokeWidth="1" />
            <text x="35" y="14" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="7" fill="#2C4A6B">{item.label}</text>
            <text x="35" y="58" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="8" fill="#A03B2C">{item.ratio}</text>
          </g>
        ))}
      </svg>
      <FigCaption label="FIG. B" desc="arthropod strength ratios" />
    </div>
  )
}

function SquareCubeLawDiagram() {
  return (
    <div className="my-3">
      <svg viewBox="0 0 320 80" className="h-auto w-full" aria-hidden="true">
        <rect x="4" y="4" width="312" height="72" fill="#F7EFD4" stroke="#1A1614" strokeWidth="1.5" strokeDasharray="3 2" />
        {[
          { x: 50, scale: 0.5, label: 'SMALL' },
          { x: 160, scale: 1, label: 'MEDIUM' },
          { x: 260, scale: 1.6, label: 'HUMAN-SIZE' },
        ].map((item) => (
          <g key={item.label}>
            <ellipse cx={item.x} cy={55 - item.scale * 8} rx={12 * item.scale} ry={8 * item.scale} fill="#D8342A" stroke="#1A1614" strokeWidth="1.5" opacity={item.scale > 1.2 ? 0.5 : 1} />
            {item.scale > 1.2 && (
              <text x={item.x} y={30} textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="7" fill="#A03B2C">COLLAPSE</text>
            )}
            <text x={item.x} y="68" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="6" fill="#2C4A6B">{item.label}</text>
          </g>
        ))}
        <path d="M70 20 L250 20" stroke="#8B7355" strokeWidth="0.8" strokeDasharray="2 2" />
        <text x="160" y="14" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="7" fill="#8B7355">SQUARE-CUBE LAW</text>
      </svg>
      <FigCaption label="FIG. C" desc="scaling failure at size" />
    </div>
  )
}

function TranscriptionFlowDiagram() {
  return (
    <div className="mt-3">
      <svg viewBox="0 0 320 70" className="h-auto w-full" aria-hidden="true">
        <rect x="4" y="4" width="312" height="62" fill="#F7EFD4" stroke="#1A1614" strokeWidth="1.5" strokeDasharray="3 2" />
        <rect x="20" y="25" width="40" height="20" fill="#D8342A" stroke="#1A1614" strokeWidth="1.5" rx="2" />
        <text x="40" y="38" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="7" fill="#F1E6C7">DNA</text>
        <path d="M65 35 L95 35" stroke="#1A1614" strokeWidth="1.5" markerEnd="url(#arr)" />
        <text x="80" y="28" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="6" fill="#A03B2C">TRANSCRIBE</text>
        <rect x="100" y="25" width="50" height="20" fill="#2C4A6B" stroke="#1A1614" strokeWidth="1.5" rx="2" />
        <text x="125" y="38" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="7" fill="#F1E6C7">mRNA</text>
        <path d="M155 35 L185 35" stroke="#1A1614" strokeWidth="1.5" />
        <text x="170" y="28" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="6" fill="#A03B2C">TRANSLATE</text>
        <rect x="190" y="25" width="50" height="20" fill="#E9B840" stroke="#1A1614" strokeWidth="1.5" rx="2" />
        <text x="215" y="38" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="7" fill="#1A1614">PROTEIN</text>
      </svg>
      <FigCaption label="FIG. B" desc="transcription → translation flow" />
    </div>
  )
}

const diagramMap = {
  footComparison: FootComparisonDiagram,
  vanderWaals: VanderWaalsDiagram,
  eightEyeLayout: EightEyeLayoutDiagram,
  silkTypes: SilkTypesDiagram,
  vibrationWave: VibrationWaveDiagram,
  strengthRatios: StrengthRatiosDiagram,
  squareCubeLaw: SquareCubeLawDiagram,
  transcriptionFlow: TranscriptionFlowDiagram,
}

export default function SecondaryDiagrams({ types = [], tab = 'comics', inlineKey = null }) {
  if (!types.length) return null

  return (
    <div className="secondary-diagrams space-y-2">
      {types.map((type) => {
        const Diagram = diagramMap[type]
        if (!Diagram) return null

        // Show vanderWaals inline in biology tab only
        if (type === 'vanderWaals' && tab !== 'biology') return null
        if (type === 'squareCubeLaw' && tab !== 'biology') return null

        return (
          <div key={type} className={inlineKey === type ? 'float-right ml-3 max-w-[45%]' : ''}>
            <Diagram />
          </div>
        )
      })}
    </div>
  )
}

export function SecondaryDiagramsBelow({ types = [] }) {
  const belowTypes = types.filter((t) => t !== 'vanderWaals')
  if (!belowTypes.length) return null

  return (
    <div className="mt-2 space-y-2">
      {belowTypes.slice(0, 1).map((type) => {
        const Diagram = diagramMap[type]
        if (!Diagram) return null
        return <Diagram key={type} />
      })}
    </div>
  )
}
