function SpiderIcon() {
  return (
    <svg viewBox="0 0 20 20" className="inline-block h-4 w-4 align-text-bottom" aria-hidden="true">
      <ellipse cx="10" cy="11" rx="3" ry="4" fill="#1A1614" />
      <line x1="10" y1="7" x2="10" y2="3" stroke="#1A1614" strokeWidth="1.2" />
      <line x1="6" y1="9" x2="2" y2="6" stroke="#1A1614" strokeWidth="1" />
      <line x1="14" y1="9" x2="18" y2="6" stroke="#1A1614" strokeWidth="1" />
      <line x1="6" y1="13" x2="1" y2="16" stroke="#1A1614" strokeWidth="1" />
      <line x1="14" y1="13" x2="19" y2="16" stroke="#1A1614" strokeWidth="1" />
    </svg>
  )
}

function GeckoIcon() {
  return (
    <svg viewBox="0 0 20 20" className="inline-block h-4 w-4 align-text-bottom" aria-hidden="true">
      <ellipse cx="10" cy="10" rx="7" ry="5" fill="#2C4A6B" stroke="#1A1614" strokeWidth="1" />
      <circle cx="13" cy="8" r="1.2" fill="#F1E6C7" />
      <path d="M4 12 Q2 16 4 18" fill="none" stroke="#1A1614" strokeWidth="1" />
    </svg>
  )
}

function DnaIcon() {
  return (
    <svg viewBox="0 0 20 20" className="inline-block h-4 w-4 align-text-bottom" aria-hidden="true">
      <circle cx="7" cy="5" r="2" fill="#D8342A" stroke="#1A1614" strokeWidth="0.8" />
      <circle cx="13" cy="5" r="2" fill="#2C4A6B" stroke="#1A1614" strokeWidth="0.8" />
      <circle cx="7" cy="10" r="2" fill="#2C4A6B" stroke="#1A1614" strokeWidth="0.8" />
      <circle cx="13" cy="10" r="2" fill="#D8342A" stroke="#1A1614" strokeWidth="0.8" />
      <circle cx="7" cy="15" r="2" fill="#D8342A" stroke="#1A1614" strokeWidth="0.8" />
      <circle cx="13" cy="15" r="2" fill="#2C4A6B" stroke="#1A1614" strokeWidth="0.8" />
      <line x1="7" y1="5" x2="13" y2="5" stroke="#E9B840" strokeWidth="1" />
      <line x1="7" y1="10" x2="13" y2="10" stroke="#E9B840" strokeWidth="1" />
      <line x1="7" y1="15" x2="13" y2="15" stroke="#E9B840" strokeWidth="1" />
    </svg>
  )
}

const icons = {
  spider: SpiderIcon,
  gecko: GeckoIcon,
  dna: DnaIcon,
}

export default function InlineMiniIcon({ type }) {
  const Icon = icons[type]
  if (!Icon) return null
  return (
    <span className="mx-0.5 inline-flex" title="">
      <Icon />
    </span>
  )
}

export function InlineIconRow({ types = [] }) {
  if (!types.length) return null
  return (
    <span className="ml-1 inline-flex gap-0.5">
      {types.map((t) => (
        <InlineMiniIcon key={t} type={t} />
      ))}
    </span>
  )
}
