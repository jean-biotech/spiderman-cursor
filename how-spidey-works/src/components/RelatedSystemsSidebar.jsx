import { systems } from '../data/systems'

export default function RelatedSystemsSidebar({ currentId, onSelect }) {
  const current = systems.find((s) => s.id === currentId)
  if (!current?.relatedSystems?.length) return null

  const related = current.relatedSystems
    .map((id) => systems.find((s) => s.id === id))
    .filter(Boolean)

  return (
    <aside
      className="related-sidebar absolute right-0 top-24 z-20 hidden w-[88px] border-l border-dashed border-[var(--ink)]/25 bg-[var(--paper)]/90 py-3 pl-2 pr-1 xl:block"
      aria-label="Related systems"
    >
      <p className="mb-2 font-mono-zine text-[8px] leading-tight tracking-[0.12em] text-[var(--halftone)]">
        RELATED SYSTEMS
      </p>
      <ul className="space-y-3">
        {related.map((sys) => (
          <li key={sys.id}>
            <button
              type="button"
              onClick={() => onSelect(sys.id)}
              className="group w-full text-left"
            >
              <span className="mb-0.5 block font-mono-zine text-[8px] tracking-[0.08em] text-[var(--news-blue)] group-hover:text-[var(--spidey-red)]">
                SYS {sys.id}
              </span>
              <span className="block font-mono-zine text-[7px] leading-tight tracking-[0.05em] text-[var(--ink)] group-hover:underline">
                {sys.title.split(' ')[0]}
              </span>
              <span className="mt-1 inline-block text-[10px] text-[var(--spidey-red)] opacity-60 group-hover:opacity-100">
                ↗
              </span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
