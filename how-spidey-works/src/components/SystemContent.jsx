import PullQuote from './PullQuote'
import SecondaryDiagrams from './SecondaryDiagrams'
import { InlineIconRow } from './InlineMiniIcon'

function splitForPullQuote(text) {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text]
  if (sentences.length < 2) {
    return { before: text, after: '' }
  }
  const mid = Math.ceil(sentences.length / 2)
  return {
    before: sentences.slice(0, mid).join('').trim(),
    after: sentences.slice(mid).join('').trim(),
  }
}

export default function SystemContent({ system, tab, content }) {
  const { before, after } = splitForPullQuote(content)
  const icons = system.inlineIcons?.[tab] || []
  const secondaryTypes = system.secondaryDiagrams || []

  return (
    <div className="relative">
      {/* Marginalia */}
      {system.marginalia?.map((note, i) => (
        <span
          key={note}
          className="pointer-events-none absolute font-accent text-[11px] text-[var(--spidey-red)]"
          style={{
            right: i === 0 ? '-4px' : '12px',
            top: `${18 + i * 28}%`,
            transform: `rotate(${i % 2 === 0 ? -12 : 8}deg)`,
            opacity: 0.85,
          }}
          aria-hidden="true"
        >
          {note}
        </span>
      ))}

      <p className="font-body text-[16px] font-medium leading-[1.7] text-[var(--ink)] sm:text-[18px]">
        {before}
        <InlineIconRow types={icons} />
      </p>

      <PullQuote quote={system.pullQuote} />

      <div className="relative clear-both">
        {tab === 'biology' && secondaryTypes.includes('vanderWaals') && (
          <SecondaryDiagrams types={['vanderWaals']} tab={tab} inlineKey="vanderWaals" />
        )}
        {tab === 'biology' && secondaryTypes.includes('squareCubeLaw') && system.id === 5 && (
          <SecondaryDiagrams types={['squareCubeLaw']} tab={tab} inlineKey="squareCubeLaw" />
        )}

        {after && (
          <p className="font-body text-[16px] font-medium leading-[1.7] text-[var(--ink)] sm:text-[18px]">
            {after}
          </p>
        )}
      </div>

      <SecondaryDiagrams types={secondaryTypes.filter((t) => !['vanderWaals', 'squareCubeLaw', 'footComparison', 'strengthRatios'].includes(t))} tab={tab} />
    </div>
  )
}
