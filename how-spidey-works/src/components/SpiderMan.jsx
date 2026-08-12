import { motion, useReducedMotion } from 'framer-motion'
import { systems } from '../data/systems'

function ActionLines({ opacity = 0.2, cx = 200, cy = 230 }) {
  const lines = Array.from({ length: 20 }, (_, i) => {
    const angle = (i / 20) * Math.PI * 2
    const x1 = cx + Math.cos(angle) * 50
    const y1 = cy + Math.sin(angle) * 50
    const x2 = cx + Math.cos(angle) * 200
    const y2 = cy + Math.sin(angle) * 200
    return { x1, y1, x2, y2 }
  })

  return (
    <g opacity={opacity} stroke="var(--ink)" strokeWidth="1">
      {lines.map((line, i) => (
        <line key={i} {...line} />
      ))}
    </g>
  )
}

function LandingLines({ x, y, angle = 0 }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle})`} opacity="0.45" stroke="#1A1614" strokeWidth="1">
      <line x1="-8" y1="4" x2="-18" y2="10" />
      <line x1="0" y1="6" x2="0" y2="16" />
      <line x1="8" y1="4" x2="18" y2="10" />
      <line x1="-4" y1="-2" x2="-12" y2="-8" />
      <line x1="4" y1="-2" x2="12" y2="-8" />
    </g>
  )
}

function CrossHatch({ x, y, w, h }) {
  const lines = []
  for (let i = 0; i < 5; i++) {
    lines.push(
      <line key={`a${i}`} x1={x + i * 3} y1={y} x2={x + i * 3 - 8} y2={y + h} stroke="#1A1614" strokeWidth="0.6" opacity="0.25" />,
      <line key={`b${i}`} x1={x + i * 3} y1={y + h} x2={x + i * 3 + 8} y2={y} stroke="#1A1614" strokeWidth="0.6" opacity="0.2" />,
    )
  }
  return <g>{lines}</g>
}

function WebPattern({ cx, cy, rx, ry, lines = 6 }) {
  const radial = Array.from({ length: lines }, (_, i) => {
    const angle = (i / lines) * Math.PI * 2 - Math.PI / 2
    return (
      <line
        key={`r${i}`}
        x1={cx}
        y1={cy}
        x2={cx + Math.cos(angle) * rx}
        y2={cy + Math.sin(angle) * ry}
        stroke="#1A1614"
        strokeWidth="1.2"
        opacity="0.45"
      />
    )
  })
  const arcs = [0.35, 0.55, 0.75].map((scale, i) => (
    <ellipse
      key={`a${i}`}
      cx={cx}
      cy={cy}
      rx={rx * scale}
      ry={ry * scale}
      fill="none"
      stroke="#1A1614"
      strokeWidth="1"
      opacity="0.35"
    />
  ))
  return <g>{radial}{arcs}</g>
}

function SpideyFigure({ reduceMotion }) {
  return (
    <g>
      <defs>
        <pattern id="spidey-red-halftone" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.75" fill="#8B1A14" opacity="0.15" />
        </pattern>
        <pattern id="spidey-blue-tone" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" fill="#2C4A6B" opacity="0.45" />
        </pattern>
      </defs>

      {/* Animated halftone overlay on red areas */}
      <motion.g
        animate={reduceMotion ? undefined : { x: [0, 1.5, 0], y: [0, -1, 0] }}
        transition={reduceMotion ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Dynamic crouched pose — wider, lower */}
        {/* Left leg — bent back */}
        <path
          d="M155 295 C130 330 105 365 78 395 C68 408 55 418 42 422"
          fill="none"
          stroke="#1A1614"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M155 295 C130 330 105 365 78 395 C68 408 55 418 42 422"
          fill="none"
          stroke="#D8342A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M155 295 C130 330 105 365 78 395 C68 408 55 418 42 422"
          fill="none"
          stroke="url(#spidey-red-halftone)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Right leg — spring ready */}
        <path
          d="M245 290 C275 320 305 350 335 375 C348 388 358 398 368 405"
          fill="none"
          stroke="#1A1614"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M245 290 C275 320 305 350 335 375 C348 388 358 398 368 405"
          fill="none"
          stroke="#D8342A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Boots */}
        <ellipse cx="38" cy="424" rx="24" ry="11" fill="#1A1614" />
        <ellipse cx="38" cy="422" rx="19" ry="8" fill="#D8342A" />
        <ellipse cx="38" cy="422" rx="19" ry="8" fill="url(#spidey-red-halftone)" />
        <CrossHatch x={28} y={415} w={20} h={12} />
        <ellipse cx="372" cy="407" rx="24" ry="11" fill="#1A1614" />
        <ellipse cx="372" cy="405" rx="19" ry="8" fill="#D8342A" />
        <LandingLines x={38} y={420} angle={-15} />
        <LandingLines x={372} y={403} angle={20} />

        {/* Torso — leaned forward */}
        <ellipse cx="205" cy="245" rx="54" ry="58" fill="#1A1614" />
        <ellipse cx="205" cy="245" rx="48" ry="52" fill="#D8342A" />
        <ellipse cx="205" cy="245" rx="48" ry="52" fill="url(#spidey-red-halftone)" />
        <WebPattern cx={205} cy={245} rx={46} ry={50} lines={8} />

        {/* Spider emblem */}
        <g transform="translate(205,240)" fill="#1A1614">
          <ellipse cx="0" cy="0" rx="10" ry="12" />
          <path d="M-8,-4 C-22,-14 -28,-8 -30,-2" stroke="#1A1614" strokeWidth="1.5" fill="none" />
          <path d="M8,-4 C22,-14 28,-8 30,-2" stroke="#1A1614" strokeWidth="1.5" fill="none" />
          <path d="M-9,2 C-24,0 -28,10 -26,16" stroke="#1A1614" strokeWidth="1.5" fill="none" />
          <path d="M9,2 C24,0 28,10 26,16" stroke="#1A1614" strokeWidth="1.5" fill="none" />
          <path d="M-6,8 C-18,16 -16,24 -12,28" stroke="#1A1614" strokeWidth="1.5" fill="none" />
          <path d="M6,8 C18,16 16,24 12,28" stroke="#1A1614" strokeWidth="1.5" fill="none" />
        </g>

        {/* Right arm reaching — wall crawl */}
        <path
          d="M158 210 C120 225 85 255 72 295"
          fill="none"
          stroke="#1A1614"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M158 210 C120 225 85 255 72 295"
          fill="none"
          stroke="#2C4A6B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M158 210 C120 225 85 255 72 295"
          fill="none"
          stroke="url(#spidey-blue-tone)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Left arm braced */}
        <path
          d="M252 208 C290 218 325 248 345 285"
          fill="none"
          stroke="#1A1614"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M252 208 C290 218 325 248 345 285"
          fill="none"
          stroke="#2C4A6B"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Hands */}
        <ellipse cx="68" cy="302" rx="15" ry="12" fill="#1A1614" />
        <ellipse cx="68" cy="302" rx="12" ry="9" fill="#D8342A" />
        <ellipse cx="68" cy="302" rx="12" ry="9" fill="url(#spidey-red-halftone)" />
        <LandingLines x={68} y={298} angle={-25} />
        <ellipse cx="350" cy="290" rx="15" ry="12" fill="#1A1614" />
        <ellipse cx="350" cy="290" rx="12" ry="9" fill="#D8342A" />
        <LandingLines x={350} y={286} angle={30} />

        {/* Head — tilted */}
        <g transform="rotate(-8 205 150)">
          <ellipse cx="205" cy="150" rx="38" ry="40" fill="#1A1614" />
          <ellipse cx="205" cy="150" rx="34" ry="36" fill="#D8342A" />
          <ellipse cx="205" cy="150" rx="34" ry="36" fill="url(#spidey-red-halftone)" />
          <WebPattern cx={205} cy={150} rx={32} ry={34} lines={7} />

          <ellipse cx="190" cy="152" rx="13" ry="17" fill="#F1E6C7" stroke="#1A1614" strokeWidth="2" />
          <ellipse cx="220" cy="152" rx="13" ry="17" fill="#F1E6C7" stroke="#1A1614" strokeWidth="2" />
          <ellipse cx="190" cy="154" rx="7" ry="10" fill="#1A1614" opacity="0.12" />
          <ellipse cx="220" cy="154" rx="7" ry="10" fill="#1A1614" opacity="0.12" />
        </g>

        {/* Registration offset */}
        <ellipse cx="207" cy="152" rx="34" ry="36" fill="none" stroke="#2C4A6B" strokeWidth="1" opacity="0.2" />
      </motion.g>
    </g>
  )
}

function Hotspot({
  system,
  selectedId,
  viewedIds = [],
  onSelect,
  showLabels = true,
  reduceMotion,
}) {
  const isSelected = selectedId === system.id
  const isViewed = viewedIds.includes(system.id)
  const cx = (system.hotspotPosition.x / 100) * 400
  const cy = (system.hotspotPosition.y / 100) * 440
  const labelSide = system.hotspotPosition.x > 50 ? 1 : -1

  return (
    <g
      className="cursor-pointer"
      onClick={() => onSelect?.(system.id)}
      role="button"
      tabIndex={0}
      aria-label={`${system.hotspotLabel}: ${system.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect?.(system.id)
        }
      }}
    >
      {isSelected && (
        <motion.g
          initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
          animate={reduceMotion ? { scale: 1, opacity: 1 } : { scale: [1, 1.05, 1], opacity: 1 }}
          transition={
            reduceMotion
              ? { duration: 0.2 }
              : { scale: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }, opacity: { duration: 0.2 } }
          }
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
          <polygon
            points={`${cx},${cy - 28} ${cx + 8},${cy - 8} ${cx + 28},${cy - 6} ${cx + 12},${cy + 6} ${cx + 16},${cy + 26} ${cx},${cy + 14} ${cx - 16},${cy + 26} ${cx - 12},${cy + 6} ${cx - 28},${cy - 6} ${cx - 8},${cy - 8}`}
            fill="#E9B840"
            opacity="0.85"
          />
        </motion.g>
      )}

      <motion.g
        whileHover={reduceMotion ? undefined : { scale: 1.25 }}
        animate={
          reduceMotion
            ? undefined
            : isSelected
              ? { scale: 1.15 }
              : { scale: [1, 1.08, 1] }
        }
        transition={
          reduceMotion
            ? undefined
            : isSelected
              ? { duration: 0.2 }
              : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
        }
        style={{ transformOrigin: `${cx}px ${cy}px` }}
        className="hotspot-marker"
      >
        <circle
          cx={cx}
          cy={cy}
          r="16"
          fill={isSelected ? '#D8342A' : '#F7EFD4'}
          stroke="#D8342A"
          strokeWidth="3"
        />
        <circle
          cx={cx + 1.5}
          cy={cy + 1}
          r="16"
          fill="none"
          stroke="#2C4A6B"
          strokeWidth="1"
          opacity="0.35"
        />
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          fontFamily="Bungee, sans-serif"
          fontSize="13"
          fill={isSelected ? '#F1E6C7' : '#1A1614'}
        >
          {system.id}
        </text>

        <g className="hotspot-bang pointer-events-none opacity-0 transition-opacity duration-150">
          <polygon
            points={`${cx + 22},${cy - 28} ${cx + 26},${cy - 18} ${cx + 36},${cy - 16} ${cx + 28},${cy - 10} ${cx + 30},${cy} ${cx + 22},${cy - 6} ${cx + 14},${cy} ${cx + 16},${cy - 10} ${cx + 8},${cy - 16} ${cx + 18},${cy - 18}`}
            fill="#E9B840"
            stroke="#1A1614"
            strokeWidth="1"
          />
          <text x={cx + 22} y={cy - 12} textAnchor="middle" fontFamily="Bungee, sans-serif" fontSize="10" fill="#1A1614">
            !
          </text>
        </g>
      </motion.g>

      {showLabels && (
        <g>
          <text
            x={cx + labelSide * 28}
            y={cy + 4}
            textAnchor={labelSide > 0 ? 'start' : 'end'}
            fontFamily="Special Elite, monospace"
            fontSize="10"
            fill="#1A1614"
            letterSpacing="1.2"
            opacity="0.85"
          >
            {system.hotspotLabel}
          </text>
          {isViewed && (
            <text
              x={cx + labelSide * 28}
              y={cy + 16}
              textAnchor={labelSide > 0 ? 'start' : 'end'}
              fontFamily="Special Elite, monospace"
              fontSize="7"
              fill="#A03B2C"
              letterSpacing="0.8"
            >
              STAMPED
            </text>
          )}
        </g>
      )}
    </g>
  )
}

export default function SpiderMan({
  selectedId = null,
  viewedIds = [],
  onSelect,
  showLabels = true,
  showActionLines = true,
  className = '',
  compact = false,
}) {
  const reduceMotion = useReducedMotion()

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 400 440"
        className="h-full w-full drop-shadow-sm"
        role="img"
        aria-label="Spider-Man anatomy chart with six interactive hotspots"
      >
        {showActionLines && <ActionLines opacity={0.16} cx={205} cy={240} />}
        <SpideyFigure reduceMotion={reduceMotion} />
        {systems.map((system) => (
          <Hotspot
            key={system.id}
            system={system}
            selectedId={selectedId}
            viewedIds={viewedIds}
            onSelect={onSelect}
            showLabels={showLabels && !compact}
            reduceMotion={reduceMotion}
          />
        ))}
      </svg>
    </div>
  )
}

export function SpideyThumbsUp({ className = '' }) {
  return (
    <svg viewBox="0 0 200 240" className={className} role="img" aria-label="Spider-Man giving a thumbs up">
      <defs>
        <pattern id="thumb-halftone" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.8" fill="#8B7355" opacity="0.4" />
        </pattern>
      </defs>
      <ellipse cx="100" cy="150" rx="40" ry="48" fill="#1A1614" />
      <ellipse cx="100" cy="150" rx="35" ry="43" fill="#D8342A" />
      <ellipse cx="100" cy="150" rx="35" ry="43" fill="url(#thumb-halftone)" />
      <ellipse cx="100" cy="148" rx="8" ry="10" fill="#1A1614" />
      <ellipse cx="100" cy="80" rx="32" ry="36" fill="#1A1614" />
      <ellipse cx="100" cy="80" rx="28" ry="32" fill="#D8342A" />
      <ellipse cx="88" cy="80" rx="10" ry="14" fill="#F1E6C7" stroke="#1A1614" strokeWidth="2" />
      <ellipse cx="112" cy="80" rx="10" ry="14" fill="#F1E6C7" stroke="#1A1614" strokeWidth="2" />
      <path d="M130 140 C155 120 165 100 168 78" fill="none" stroke="#1A1614" strokeWidth="12" strokeLinecap="round" />
      <path d="M130 140 C155 120 165 100 168 78" fill="none" stroke="#2C4A6B" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="168" cy="68" rx="12" ry="16" fill="#D8342A" stroke="#1A1614" strokeWidth="2" />
      <rect x="160" y="48" width="10" height="18" rx="4" fill="#D8342A" stroke="#1A1614" strokeWidth="2" />
      <path d="M70 145 C50 165 45 185 48 200" fill="none" stroke="#1A1614" strokeWidth="12" strokeLinecap="round" />
      <path d="M70 145 C50 165 45 185 48 200" fill="none" stroke="#2C4A6B" strokeWidth="8" strokeLinecap="round" />
    </svg>
  )
}
