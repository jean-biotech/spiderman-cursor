import { useReducedMotion } from 'framer-motion'

const MOTES = [
  { left: '12%', top: '20%', delay: 0, duration: 18 },
  { left: '68%', top: '35%', delay: 2, duration: 22 },
  { left: '42%', top: '70%', delay: 4, duration: 20 },
  { left: '85%', top: '15%', delay: 1, duration: 24 },
  { left: '25%', top: '55%', delay: 3, duration: 19 },
  { left: '55%', top: '88%', delay: 5, duration: 21 },
]

export default function DustMotes() {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {MOTES.map((mote, i) => (
        <span
          key={i}
          className="dust-mote absolute h-1 w-1 rounded-full bg-[var(--halftone)]"
          style={{
            left: mote.left,
            top: mote.top,
            animationDelay: `${mote.delay}s`,
            animationDuration: `${mote.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
