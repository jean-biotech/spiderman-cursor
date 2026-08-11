import { motion, useReducedMotion } from 'framer-motion'
import { systems } from '../data/systems'

function ActionLines({ opacity = 0.2 }) {
  const lines = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2
    const x1 = 200 + Math.cos(angle) * 55
    const y1 = 220 + Math.sin(angle) * 55
    const x2 = 200 + Math.cos(angle) * 195
    const y2 = 220 + Math.sin(angle) * 195
    return { x1, y1, x2, y2 }
  })

  return (
    <g opacity={opacity} stroke="var(--ink)" strokeWidth="1.2">
      {lines.map((line, i) => (
        <line key={i} {...line} />
      ))}
    </g>
  )
}

function SpideyFigure() {
  return (
    <g>
      {/* Halftone body shading via circles */}
      <defs>
        <pattern id="spidey-halftone" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1" fill="#8B7355" opacity="0.35" />
        </pattern>
        <pattern id="spidey-blue-tone" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" fill="#2C4A6B" opacity="0.45" />
        </pattern>
      </defs>

      {/* Crouched pose figure */}
      {/* Legs */}
      <path
        d="M165 280 C155 310 140 340 125 365 C118 378 108 390 95 398"
        fill="none"
        stroke="#1A1614"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M165 280 C155 310 140 340 125 365 C118 378 108 390 95 398"
        fill="none"
        stroke="#D8342A"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M235 280 C250 312 270 342 290 362 C300 374 315 385 330 392"
        fill="none"
        stroke="#1A1614"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M235 280 C250 312 270 342 290 362 C300 374 315 385 330 392"
        fill="none"
        stroke="#D8342A"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Boots */}
      <ellipse cx="92" cy="400" rx="22" ry="10" fill="#1A1614" />
      <ellipse cx="92" cy="398" rx="18" ry="7" fill="#D8342A" />
      <ellipse cx="333" cy="394" rx="22" ry="10" fill="#1A1614" />
      <ellipse cx="333" cy="392" rx="18" ry="7" fill="#D8342A" />

      {/* Torso */}
      <ellipse cx="200" cy="235" rx="52" ry="62" fill="#1A1614" />
      <ellipse cx="200" cy="235" rx="46" ry="56" fill="#D8342A" />
      <ellipse cx="200" cy="235" rx="46" ry="56" fill="url(#spidey-halftone)" />

      {/* Spider emblem */}
      <g transform="translate(200,230)" fill="#1A1614">
        <ellipse cx="0" cy="0" rx="10" ry="12" />
        <path d="M-8,-4 C-22,-14 -28,-8 -30,-2" stroke="#1A1614" strokeWidth="2.5" fill="none" />
        <path d="M8,-4 C22,-14 28,-8 30,-2" stroke="#1A1614" strokeWidth="2.5" fill="none" />
        <path d="M-9,2 C-24,0 -28,10 -26,16" stroke="#1A1614" strokeWidth="2.5" fill="none" />
        <path d="M9,2 C24,0 28,10 26,16" stroke="#1A1614" strokeWidth="2.5" fill="none" />
        <path d="M-6,8 C-18,16 -16,24 -12,28" stroke="#1A1614" strokeWidth="2.5" fill="none" />
        <path d="M6,8 C18,16 16,24 12,28" stroke="#1A1614" strokeWidth="2.5" fill="none" />
      </g>

      {/* Web pattern lines on torso */}
      <path d="M165 210 Q200 195 235 210" stroke="#1A1614" strokeWidth="1.2" fill="none" opacity="0.55" />
      <path d="M160 240 Q200 225 240 240" stroke="#1A1614" strokeWidth="1.2" fill="none" opacity="0.55" />
      <path d="M165 270 Q200 255 235 270" stroke="#1A1614" strokeWidth="1.2" fill="none" opacity="0.55" />
      <path d="M185 185 L185 285" stroke="#1A1614" strokeWidth="1" fill="none" opacity="0.4" />
      <path d="M215 185 L215 285" stroke="#1A1614" strokeWidth="1" fill="none" opacity="0.4" />

      {/* Right arm (viewer left) reaching down */}
      <path
        d="M158 200 C130 220 105 250 88 285"
        fill="none"
        stroke="#1A1614"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M158 200 C130 220 105 250 88 285"
        fill="none"
        stroke="#2C4A6B"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M158 200 C130 220 105 250 88 285"
        fill="none"
        stroke="url(#spidey-blue-tone)"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Left arm (viewer right) planted */}
      <path
        d="M242 200 C275 215 300 245 318 275"
        fill="none"
        stroke="#1A1614"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M242 200 C275 215 300 245 318 275"
        fill="none"
        stroke="#2C4A6B"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Hands */}
      <ellipse cx="86" cy="292" rx="14" ry="11" fill="#1A1614" />
      <ellipse cx="86" cy="292" rx="11" ry="8" fill="#D8342A" />
      <ellipse cx="322" cy="280" rx="14" ry="11" fill="#1A1614" />
      <ellipse cx="322" cy="280" rx="11" ry="8" fill="#D8342A" />

      {/* Head / mask */}
      <ellipse cx="200" cy="145" rx="38" ry="42" fill="#1A1614" />
      <ellipse cx="200" cy="145" rx="34" ry="38" fill="#D8342A" />
      <ellipse cx="200" cy="145" rx="34" ry="38" fill="url(#spidey-halftone)" opacity="0.5" />

      {/* Eye lenses */}
      <ellipse cx="185" cy="145" rx="12" ry="16" fill="#F1E6C7" stroke="#1A1614" strokeWidth="2.5" />
      <ellipse cx="215" cy="145" rx="12" ry="16" fill="#F1E6C7" stroke="#1A1614" strokeWidth="2.5" />
      <ellipse cx="185" cy="147" rx="7" ry="10" fill="#1A1614" opacity="0.15" />
      <ellipse cx="215" cy="147" rx="7" ry="10" fill="#1A1614" opacity="0.15" />

      {/* Web lines on mask */}
      <path d="M170 125 Q200 118 230 125" stroke="#1A1614" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M168 145 Q200 138 232 145" stroke="#1A1614" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M172 165 Q200 158 228 165" stroke="#1A1614" strokeWidth="1" fill="none" opacity="0.5" />
      <line x1="200" y1="110" x2="200" y2="180" stroke="#1A1614" strokeWidth="1" opacity="0.4" />

      {/* Ink registration offset accent */}
      <ellipse cx="202" cy="147" rx="34" ry="38" fill="none" stroke="#2C4A6B" strokeWidth="1" opacity="0.25" />
    </g>
  )
}

function Hotspot({
  system,
  selectedId,
  onSelect,
  showLabels = true,
  reduceMotion,
}) {
  const isSelected = selectedId === system.id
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
          animate={{ scale: 1, opacity: 1 }}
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
        {/* Registration offset ring */}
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

        {/* Hover bang */}
        <g className="hotspot-bang pointer-events-none opacity-0 transition-opacity duration-150">
          <polygon
            points={`${cx + 22},${cy - 28} ${cx + 26},${cy - 18} ${cx + 36},${cy - 16} ${cx + 28},${cy - 10} ${cx + 30},${cy} ${cx + 22},${cy - 6} ${cx + 14},${cy} ${cx + 16},${cy - 10} ${cx + 8},${cy - 16} ${cx + 18},${cy - 18}`}
            fill="#E9B840"
            stroke="#1A1614"
            strokeWidth="1"
          />
          <text
            x={cx + 22}
            y={cy - 12}
            textAnchor="middle"
            fontFamily="Bungee, sans-serif"
            fontSize="10"
            fill="#1A1614"
          >
            !
          </text>
        </g>
      </motion.g>

      {showLabels && (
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
      )}
    </g>
  )
}

export default function SpiderMan({
  selectedId = null,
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
        {showActionLines && <ActionLines opacity={0.18} />}
        <SpideyFigure />
        {systems.map((system) => (
          <Hotspot
            key={system.id}
            system={system}
            selectedId={selectedId}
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
      {/* Body */}
      <ellipse cx="100" cy="150" rx="40" ry="48" fill="#1A1614" />
      <ellipse cx="100" cy="150" rx="35" ry="43" fill="#D8342A" />
      <ellipse cx="100" cy="150" rx="35" ry="43" fill="url(#thumb-halftone)" />
      {/* Spider */}
      <ellipse cx="100" cy="148" rx="8" ry="10" fill="#1A1614" />
      {/* Head */}
      <ellipse cx="100" cy="80" rx="32" ry="36" fill="#1A1614" />
      <ellipse cx="100" cy="80" rx="28" ry="32" fill="#D8342A" />
      <ellipse cx="88" cy="80" rx="10" ry="14" fill="#F1E6C7" stroke="#1A1614" strokeWidth="2" />
      <ellipse cx="112" cy="80" rx="10" ry="14" fill="#F1E6C7" stroke="#1A1614" strokeWidth="2" />
      {/* Thumbs up arm */}
      <path d="M130 140 C155 120 165 100 168 78" fill="none" stroke="#1A1614" strokeWidth="12" strokeLinecap="round" />
      <path d="M130 140 C155 120 165 100 168 78" fill="none" stroke="#2C4A6B" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="168" cy="68" rx="12" ry="16" fill="#D8342A" stroke="#1A1614" strokeWidth="2" />
      <rect x="160" y="48" width="10" height="18" rx="4" fill="#D8342A" stroke="#1A1614" strokeWidth="2" />
      {/* Other arm */}
      <path d="M70 145 C50 165 45 185 48 200" fill="none" stroke="#1A1614" strokeWidth="12" strokeLinecap="round" />
      <path d="M70 145 C50 165 45 185 48 200" fill="none" stroke="#2C4A6B" strokeWidth="8" strokeLinecap="round" />
    </svg>
  )
}
