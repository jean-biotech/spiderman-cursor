export default function PeterClassNotes({ note }) {
  if (!note) return null

  return (
    <div className="notebook-notes relative mt-5 overflow-hidden border border-[var(--ink)]/20 px-4 py-3" style={{ transform: 'rotate(0.4deg)' }}>
      <div className="absolute inset-0 opacity-40" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-6 border-b border-[#9BB8D4]/35"
            style={{ marginTop: i === 0 ? '1.25rem' : 0 }}
          />
        ))}
      </div>
      <p className="relative z-10 mb-1 font-accent text-[12px] tracking-wide text-[var(--news-blue)]">
        PETER&apos;S CLASS NOTES
      </p>
      <p className="relative z-10 font-body text-[15px] italic leading-[1.6] text-[var(--ink)]">
        {note}
      </p>
    </div>
  )
}
