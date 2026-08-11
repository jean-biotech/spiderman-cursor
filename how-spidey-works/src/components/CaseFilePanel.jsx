import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import SystemDiagram from './SystemDiagram'
import HalftonePattern from './HalftonePattern'
import { systems } from '../data/systems'

const TABS = [
  { key: 'comics', label: 'IN THE COMICS' },
  { key: 'biology', label: 'REAL BIOLOGY' },
  { key: 'hypothetical', label: 'THE HYPOTHETICAL' },
]

export default function CaseFilePanel({ system, onNext, canFinish, onFinish }) {
  const [tab, setTab] = useState('comics')
  const reduceMotion = useReducedMotion()

  if (!system) {
    return (
      <aside className="case-panel relative flex h-full flex-col justify-center overflow-hidden px-6 py-8 md:px-10">
        <HalftonePattern id="panel-empty-halftone" opacity={0.1} />
        <p
          className="relative z-10 font-[family-name:var(--font-body)] text-[18px] italic leading-[1.7] text-[var(--ink)]"
          style={{ transform: 'rotate(-0.5deg)' }}
        >
          Pick a system to explore
        </p>
        <p className="relative z-10 mt-3 font-[family-name:var(--font-mono)] text-[12px] tracking-[0.15em] text-[var(--halftone)]">
          CLICK ANY HOTSPOT · 01–06
        </p>
      </aside>
    )
  }

  const content = {
    comics: system.comics,
    biology: system.biology,
    hypothetical: system.hypothetical,
  }[tab]

  const nextSystem = systems.find((s) => s.id === system.id + 1)
  const isLast = system.id === 6

  return (
    <aside className="case-panel relative flex h-full flex-col overflow-hidden">
      <HalftonePattern id="panel-halftone" opacity={0.08} spacing={5} />

      {/* Watermarks */}
      <div
        className="pointer-events-none absolute left-[12%] top-[30%] font-[family-name:var(--font-display)] text-[48px] text-[var(--ink)] opacity-[0.06]"
        style={{ transform: 'rotate(-18deg)' }}
        aria-hidden="true"
      >
        EXAMINED
      </div>
      <div
        className="pointer-events-none absolute bottom-[20%] right-[8%] font-[family-name:var(--font-mono)] text-[14px] tracking-[0.2em] text-[var(--ink)] opacity-[0.08]"
        style={{ transform: 'rotate(8deg)' }}
        aria-hidden="true"
      >
        CASE 001
      </div>

      {/* Staples */}
      <div className="absolute left-3 top-3 z-20 flex gap-2" aria-hidden="true">
        <div className="h-4 w-2 rounded-[1px] bg-[var(--ink)] opacity-40 shadow-sm" style={{ transform: 'rotate(-8deg)' }} />
        <div className="h-4 w-2 rounded-[1px] bg-[var(--ink)] opacity-40 shadow-sm" style={{ transform: 'rotate(6deg)' }} />
      </div>

      {/* Paper curl */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 top-0 w-6 bg-gradient-to-l from-[var(--paper-edge)]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-6 sm:px-8 md:px-10 md:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={system.id}
            initial={reduceMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
            transition={{ duration: 0.28 }}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2
                className="font-[family-name:var(--font-display)] text-[24px] leading-none text-[var(--ink)] sm:text-[var(--text-system)]"
                style={{ transform: 'rotate(-0.4deg)' }}
              >
                SYSTEM {String(system.id).padStart(2, '0')}: {system.title}
              </h2>
              <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.12em] text-[var(--news-blue)] sm:text-[11px]">
                FILED UNDER: {system.filedUnder.toUpperCase()}
              </span>
            </div>

            <div className="mb-4 border-b border-dashed border-[var(--ink)]/40" />

            <div className="mb-4" style={{ transform: 'rotate(0.3deg)' }}>
              <SystemDiagram type={system.diagram} />
            </div>

            <div className="mb-4 flex flex-wrap gap-x-4 gap-y-2 border-b border-[var(--ink)]/15 pb-2">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`font-[family-name:var(--font-mono)] text-[11px] tracking-[0.1em] transition-colors sm:text-[12px] ${
                    tab === t.key
                      ? 'border-b-2 border-[var(--spidey-red)] pb-1 font-bold text-[var(--ink)]'
                      : 'pb-1 text-[var(--ink-faded)] hover:text-[var(--ink)]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={`${system.id}-${tab}`}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mb-4 font-[family-name:var(--font-body)] text-[16px] leading-[1.7] text-[var(--ink)] sm:text-[18px]"
              >
                {content}
              </motion.p>
            </AnimatePresence>

            {system.factCheck && (
              <div
                className="mb-5 border-2 border-[var(--stamp-red)] bg-[var(--stamp-red)]/5 px-4 py-3"
                style={{ transform: 'rotate(-0.6deg)' }}
              >
                <div className="mb-1 font-[family-name:var(--font-accent)] text-[13px] tracking-wide text-[var(--stamp-red)]">
                  MINOR SCIENCE NOTE
                </div>
                <p className="font-[family-name:var(--font-body)] text-[14px] leading-[1.6] text-[var(--stamp-red)]">
                  {system.factCheck}
                </p>
              </div>
            )}

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--ink)]/30 pt-4">
              <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.15em] text-[var(--halftone)]">
                {String(system.id).padStart(2, '0')} / 06
              </span>

              <div className="flex flex-wrap items-center gap-4">
                {canFinish && (
                  <button
                    type="button"
                    onClick={onFinish}
                    className="font-[family-name:var(--font-accent)] text-[16px] text-[var(--spidey-red)] underline decoration-2 underline-offset-4 transition-transform hover:translate-x-0.5"
                  >
                    → FINISH CASE
                  </button>
                )}
                {!isLast && nextSystem && (
                  <button
                    type="button"
                    onClick={() => {
                      setTab('comics')
                      onNext(nextSystem.id)
                    }}
                    className="group font-[family-name:var(--font-accent)] text-[16px] text-[var(--news-blue)] underline decoration-2 underline-offset-4 transition-transform hover:translate-x-0.5"
                  >
                    NEXT SYSTEM <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </button>
                )}
                {isLast && !canFinish && (
                  <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] text-[var(--halftone)]">
                    VIEW ALL SYSTEMS TO CLOSE
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </aside>
  )
}
