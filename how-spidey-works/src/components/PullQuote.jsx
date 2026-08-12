export default function PullQuote({ quote }) {
  if (!quote) return null

  return (
    <blockquote
      className="relative my-5 border-l-[3px] border-[var(--spidey-red)] py-2 pl-5 pr-2"
      style={{ transform: 'rotate(-0.3deg)' }}
    >
      <span className="absolute -left-1 -top-3 font-display text-[36px] leading-none text-[var(--spidey-red)] opacity-70">
        &ldquo;
      </span>
      <p className="font-body text-[20px] italic leading-[1.45] text-[var(--ink-faded)] sm:text-[22px]">
        {quote}
      </p>
      <span className="mt-1 block text-right font-display text-[28px] leading-none text-[var(--spidey-red)] opacity-60">
        &rdquo;
      </span>
    </blockquote>
  )
}
