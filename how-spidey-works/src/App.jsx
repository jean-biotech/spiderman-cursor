import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Landing from './components/Landing'
import CaseFilePanel from './components/CaseFilePanel'
import EndingScreen from './components/EndingScreen'
import SpiderMan from './components/SpiderMan'
import PaperTexture from './components/PaperTexture'
import HalftonePattern from './components/HalftonePattern'
import DustMotes from './components/DustMotes'
import ArchivalStamps from './components/ArchivalStamps'
import { systems, STORAGE_KEY } from './data/systems'

function loadViewed() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveViewed(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}

export default function App() {
  const [view, setView] = useState('landing') // landing | explore | ending | loading
  const [selectedId, setSelectedId] = useState(null)
  const [viewed, setViewed] = useState(() => loadViewed())
  const reduceMotion = useReducedMotion()

  const markViewed = useCallback((id) => {
    setViewed((prev) => {
      if (prev.includes(id)) return prev
      const next = [...prev, id]
      saveViewed(next)
      return next
    })
  }, [])

  const selectSystem = useCallback(
    (id) => {
      setSelectedId(id)
      markViewed(id)
    },
    [markViewed],
  )

  const enterCaseFile = useCallback(() => {
    setView('loading')
    const delay = reduceMotion ? 0 : 700
    window.setTimeout(() => {
      setView('explore')
      if (!selectedId) {
        selectSystem(1)
      }
    }, delay)
  }, [reduceMotion, selectedId, selectSystem])

  const handleLandingHotspot = useCallback((id) => {
    setSelectedId(id)
    markViewed(id)
  }, [markViewed])

  const allViewed = systems.every((s) => viewed.includes(s.id))

  const restart = () => {
    localStorage.removeItem(STORAGE_KEY)
    setViewed([])
    setSelectedId(null)
    setView('landing')
  }

  useEffect(() => {
    document.title = 'How Spider-Man Actually Works · A Marvel Biology Case File'
  }, [])

  return (
    <div className="app-root min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Landing onEnter={enterCaseFile} onHotspot={handleLandingHotspot} />
          </motion.div>
        )}

        {view === 'loading' && (
          <motion.div
            key="loading"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            className="relative flex min-h-screen items-center justify-center"
          >
            <PaperTexture />
            <HalftonePattern id="loading-halftone" opacity={0.12} />
            <p
              className="relative z-10 font-mono-zine text-[14px] tracking-[0.2em] text-[var(--ink)]"
              style={{ transform: 'rotate(-1deg)' }}
            >
              Loading case file...
            </p>
          </motion.div>
        )}

        {view === 'explore' && (
          <motion.div
            key="explore"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="relative min-h-screen"
          >
            <PaperTexture />
            <HalftonePattern id="explore-halftone" opacity={0.1} />
            <DustMotes />

            {/* Top bar */}
            <header className="relative z-20 flex items-center justify-between border-b border-dashed border-[var(--ink)]/35 px-4 py-3 sm:px-6">
              <button
                type="button"
                onClick={() => setView('landing')}
                className="font-mono-zine text-[11px] tracking-[0.12em] text-[var(--news-blue)] hover:text-[var(--spidey-red)]"
              >
                ← COVER
              </button>
              <span className="font-display text-[12px] text-[var(--ink)] sm:text-[14px]">
                CASE FILE 1
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono-zine text-[10px] tracking-[0.12em] text-[var(--halftone)] sm:text-[11px]">
                  {viewed.length}/6 VIEWED
                </span>
                {allViewed && (
                  <button
                    type="button"
                    onClick={() => setView('ending')}
                    className="font-accent text-[13px] text-[var(--spidey-red)] underline decoration-2 underline-offset-4 sm:text-[14px]"
                  >
                    → FINISH CASE
                  </button>
                )}
              </div>
            </header>

            {/* Connection arrow doodle between panels (desktop) */}
            <svg
              className="pointer-events-none absolute left-[42%] top-[45%] z-30 hidden h-16 w-20 text-[var(--spidey-red)] lg:block"
              viewBox="0 0 80 60"
              aria-hidden="true"
              style={{ transform: 'rotate(-8deg)' }}
            >
              <path d="M8 30 C30 10 50 10 72 28" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M62 18 L74 30 L60 36" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>

            <div className="relative z-10 flex min-h-[calc(100vh-52px)] flex-col lg:flex-row">
              {/* Left panel ~45% */}
              <section className="relative flex w-full items-center justify-center border-b border-dashed border-[var(--ink)]/30 px-4 py-6 lg:w-[45%] lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
                <ArchivalStamps variant="left" />
                <SpiderMan
                  selectedId={selectedId}
                  viewedIds={viewed}
                  onSelect={selectSystem}
                  showLabels
                  className="relative z-10 w-full max-w-[420px] lg:max-w-none"
                />
              </section>

              {/* Right panel ~55% */}
              <section className="relative w-full lg:w-[55%]">
                <CaseFilePanel
                  system={systems.find((s) => s.id === selectedId) || null}
                  onNext={selectSystem}
                  onSelectSystem={selectSystem}
                  canFinish={allViewed}
                  onFinish={() => setView('ending')}
                />
              </section>
            </div>
          </motion.div>
        )}

        {view === 'ending' && (
          <motion.div
            key="ending"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <EndingScreen onRestart={restart} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
