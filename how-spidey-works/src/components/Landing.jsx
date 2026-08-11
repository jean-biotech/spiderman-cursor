import { motion, useReducedMotion } from 'framer-motion'
import SpiderMan from './SpiderMan'
import PaperTexture from './PaperTexture'
import HalftonePattern from './HalftonePattern'

function ActionStar({ className = '', style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <polygon
        points="12,1 14.2,8.5 22,8.5 15.8,13 18,21 12,16.5 6,21 8.2,13 2,8.5 9.8,8.5"
        fill="#E9B840"
        stroke="#1A1614"
        strokeWidth="0.8"
      />
    </svg>
  )
}

export default function Landing({ onEnter, onHotspot }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--paper)] text-[var(--ink)]">
      <PaperTexture />
      <HalftonePattern id="landing-halftone" opacity={0.12} />

      <ActionStar className="absolute left-[6%] top-[12%] h-5 w-5 opacity-80" style={{ transform: 'rotate(-12deg)' }} />
      <ActionStar className="absolute right-[8%] top-[28%] h-4 w-4 opacity-70" style={{ transform: 'rotate(20deg)' }} />
      <ActionStar className="absolute bottom-[22%] left-[42%] h-3.5 w-3.5 opacity-60" style={{ transform: 'rotate(-5deg)' }} />
      <ActionStar className="absolute right-[18%] top-[8%] h-3 w-3 opacity-50" style={{ transform: 'rotate(35deg)' }} />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-[1400px] flex-col lg:flex-row">
        {/* Left: illustration ~55% */}
        <section className="relative flex w-full items-center justify-center px-4 pb-4 pt-8 lg:w-[55%] lg:justify-start lg:px-8 lg:pb-16 lg:pt-12">
          <div className="relative w-full max-w-[520px] lg:ml-[4%] lg:max-w-none">
            {/* NEW ISSUE burst */}
            <motion.div
              className="absolute -left-2 top-4 z-20 sm:left-2 sm:top-8"
              initial={reduceMotion ? false : { scale: 0.8, rotate: -8 }}
              animate={{ scale: 1, rotate: -6 }}
              transition={{ type: 'spring', stiffness: 200, damping: 12 }}
            >
              <svg viewBox="0 0 120 120" className="h-20 w-20 sm:h-24 sm:w-24">
                <polygon
                  points="60,4 72,38 108,38 80,60 90,96 60,76 30,96 40,60 12,38 48,38"
                  fill="#E9B840"
                  stroke="#1A1614"
                  strokeWidth="2"
                />
                <text
                  x="60"
                  y="52"
                  textAnchor="middle"
                  fontFamily="Bungee, sans-serif"
                  fontSize="11"
                  fill="#1A1614"
                >
                  NEW
                </text>
                <text
                  x="60"
                  y="66"
                  textAnchor="middle"
                  fontFamily="Bungee, sans-serif"
                  fontSize="11"
                  fill="#1A1614"
                >
                  ISSUE
                </text>
              </svg>
            </motion.div>

            <SpiderMan
              onSelect={(id) => {
                onHotspot(id)
                onEnter()
              }}
              showLabels={false}
              className="relative z-10 h-auto w-full"
            />
          </div>
        </section>

        {/* Right: copy ~45% */}
        <section className="relative flex w-full flex-col justify-center px-6 pb-24 pt-2 lg:w-[45%] lg:px-10 lg:pb-20 lg:pt-16 xl:pr-16">
          <p className="mb-3 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.15em] text-[var(--news-blue)]">
            CASE FILE No. 001 · MARVEL BIOLOGY SERIES
          </p>

          <h1
            className="mb-4 max-w-[12ch] font-[family-name:var(--font-display)] text-[var(--text-display)] leading-[0.9] text-[var(--ink)]"
            style={{ transform: 'rotate(-1deg)' }}
          >
            HOW SPIDER-MAN ACTUALLY WORKS
          </h1>

          <p className="mb-5 max-w-md font-[family-name:var(--font-body)] text-[18px] italic leading-[1.5] text-[var(--ink-faded)]">
            A biology explainer for people who cried at Brand New Day.
          </p>

          <p className="mb-8 max-w-md font-[family-name:var(--font-body)] text-[17px] leading-[1.7] text-[var(--ink)] sm:text-[18px]">
            Peter Parker got bit by a spider and gained superpowers. But have you ever wondered what actually happens in his body? Click any hotspot to explore six biological systems.
          </p>

          <div className="relative mb-6 inline-flex flex-col items-start">
            {/* Read this arrow doodle */}
            <svg
              viewBox="0 0 80 40"
              className="absolute -left-2 -top-8 h-8 w-16 text-[var(--spidey-red)] sm:-left-10 sm:-top-6"
              style={{ transform: 'rotate(15deg)' }}
              aria-hidden="true"
            >
              <path
                d="M8 28 C20 8 40 6 55 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path d="M48 8 L58 16 L46 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <text x="2" y="38" fontFamily="Special Elite, monospace" fontSize="9" fill="currentColor">
                read this
              </text>
            </svg>

            <button
              type="button"
              onClick={onEnter}
              className="comic-underline font-[family-name:var(--font-accent)] text-[20px] text-[var(--spidey-red)] transition-transform hover:translate-x-1 sm:text-[22px]"
            >
              → ENTER THE CASE FILE
            </button>
          </div>

          <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.12em] text-[var(--halftone)] sm:text-[12px]">
            6 SYSTEMS · APPROX. 4 MIN READ · GRAPHICS BY CASE FILE LAB
          </p>

          <p className="absolute bottom-8 right-6 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] text-[var(--halftone)] lg:bottom-16 lg:right-10">
            MMXXVI · ISSUE 001
          </p>
        </section>
      </main>

      <footer className="absolute bottom-0 left-0 right-0 z-20 border-t border-dashed border-[var(--ink)]/40 bg-[var(--paper)]/80 px-4 py-3 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2">
          <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.15em] text-[var(--ink)] sm:text-[11px]">
            COVER STORY
          </span>
          <span className="font-[family-name:var(--font-display)] text-[11px] text-[var(--ink)] sm:text-[13px]">
            SPIDER-MAN BIOLOGY
          </span>
          <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.15em] text-[var(--ink)] sm:text-[11px]">
            01/06
          </span>
        </div>
      </footer>
    </div>
  )
}
