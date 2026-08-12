const STAMPS = [
  { text: 'EXAMINED', type: 'text', top: '28%', left: '10%', rotate: -18, opacity: 0.06, size: 'text-[42px]' },
  { text: 'CASE 001', type: 'mono', top: 'auto', bottom: '18%', right: '6%', rotate: 8, opacity: 0.08, size: 'text-[13px]' },
  { text: 'REVIEWED', type: 'circle', top: '12%', right: '14%', rotate: -6, opacity: 0.12, size: 'text-[11px]' },
  { text: 'FILED', type: 'rect', top: '55%', left: '4%', rotate: 4, opacity: 0.09, size: 'text-[10px]' },
  { text: 'CROSS-REFERENCED', type: 'diagonal', top: '72%', right: '18%', rotate: -8, opacity: 0.07, size: 'text-[8px]' },
  { text: 'REVIEWED', type: 'circle', top: '40%', left: '2%', rotate: 7, opacity: 0.08, size: 'text-[9px]' },
  { text: 'FILED', type: 'rect', top: '8%', left: '55%', rotate: -3, opacity: 0.06, size: 'text-[9px]' },
]

function StampShape({ stamp }) {
  const base = `font-mono-zine tracking-[0.18em] text-[var(--stamp-red)] ${stamp.size}`

  if (stamp.type === 'circle') {
    return (
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--stamp-red)] ${base}`}
        style={{ transform: `rotate(${stamp.rotate}deg)` }}
      >
        {stamp.text}
      </div>
    )
  }

  if (stamp.type === 'rect') {
    return (
      <div
        className={`border-2 border-[var(--stamp-red)] px-2 py-1 ${base}`}
        style={{ transform: `rotate(${stamp.rotate}deg)` }}
      >
        {stamp.text}
      </div>
    )
  }

  if (stamp.type === 'diagonal') {
    return (
      <div
        className={`border border-[var(--stamp-red)] px-1.5 py-0.5 ${base}`}
        style={{ transform: `rotate(${stamp.rotate}deg)` }}
      >
        {stamp.text}
      </div>
    )
  }

  if (stamp.type === 'mono') {
    return (
      <div className={`${base} text-[var(--ink)]`} style={{ transform: `rotate(${stamp.rotate}deg)` }}>
        {stamp.text}
      </div>
    )
  }

  return (
    <div className={`font-display text-[var(--ink)] ${stamp.size}`} style={{ transform: `rotate(${stamp.rotate}deg)` }}>
      {stamp.text}
    </div>
  )
}

export default function ArchivalStamps({ variant = 'panel' }) {
  const stamps = variant === 'left'
    ? STAMPS.filter((_, i) => [0, 3, 5].includes(i))
    : STAMPS

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {stamps.map((stamp) => (
        <div
          key={`${stamp.text}-${stamp.top}-${stamp.left || stamp.right}`}
          className="absolute"
          style={{
            top: stamp.top,
            left: stamp.left,
            right: stamp.right,
            bottom: stamp.bottom,
            opacity: stamp.opacity,
          }}
        >
          <StampShape stamp={stamp} />
        </div>
      ))}
    </div>
  )
}
