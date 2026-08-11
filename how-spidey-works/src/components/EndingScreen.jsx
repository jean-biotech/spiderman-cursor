import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { toPng } from 'html-to-image'
import { SpideyThumbsUp } from './SpiderMan'
import PaperTexture from './PaperTexture'
import HalftonePattern from './HalftonePattern'

export default function EndingScreen({ onRestart }) {
  const certRef = useRef(null)
  const [downloading, setDownloading] = useState(false)
  const reduceMotion = useReducedMotion()

  const handleDownload = async () => {
    if (!certRef.current || downloading) return
    setDownloading(true)
    try {
      const dataUrl = await toPng(certRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#F1E6C7',
        // Skip cross-origin stylesheets (Google Fonts) that block cssRules reads
        filter: (node) => {
          if (node.tagName === 'LINK' && node.href && node.href.includes('fonts.googleapis.com')) {
            return false
          }
          return true
        },
        style: {
          fontFamily: '"Alfa Slab One", "Bungee", "Special Elite", "Newsreader", Georgia, serif',
        },
      })
      const link = document.createElement('a')
      link.download = 'certified-spiderman-biologist.png'
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('Certificate export failed', err)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--paper)] text-[var(--ink)]">
      <PaperTexture />
      <HalftonePattern id="ending-halftone" opacity={0.12} />

      {/* Newspaper masthead lines */}
      <div className="pointer-events-none absolute inset-x-6 top-6 border-t-2 border-b border-[var(--ink)]/50 py-2 opacity-40 sm:inset-x-12" aria-hidden="true">
        <div className="flex justify-between font-mono-zine text-[10px] tracking-[0.2em]">
          <span>THE DAILY BUGLE · SCIENCE EXTRA</span>
          <span>VOL. 01</span>
        </div>
      </div>

      <main className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-6 py-20 sm:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full"
        >
          <p className="mb-3 font-mono-zine text-[11px] tracking-[0.18em] text-[var(--news-blue)]">
            FINAL DISPOSITION · CASE FILE 001
          </p>

          <h1
            className="mb-4 font-display text-[clamp(36px,7vw,72px)] leading-[0.95] text-[var(--ink)]"
            style={{ transform: 'rotate(-0.8deg)' }}
          >
            CASE FILE 001: CLOSED
          </h1>

          <p className="mb-8 max-w-xl font-body text-[18px] italic leading-[1.5] text-[var(--ink-faded)] sm:text-[20px]">
            You now know more Spider-Man biology than Peter Parker&apos;s high school bio class.
          </p>

          <div className="mb-8 flex justify-start" style={{ transform: 'rotate(1deg)' }}>
            <SpideyThumbsUp className="h-40 w-36 sm:h-48 sm:w-44" />
          </div>

          <p className="mb-10 max-w-xl font-body text-[17px] leading-[1.7] text-[var(--ink)] sm:text-[18px]">
            This case is closed for now. But the Marvel biology series continues. Coming soon: Hulk (gamma radiation and cellular regeneration), Wolverine (adamantium and healing factor), Captain America (the super-soldier serum).
          </p>

          <div className="mb-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="comic-underline font-accent text-[18px] text-[var(--spidey-red)] transition-transform hover:translate-x-1 disabled:opacity-60 sm:text-[20px]"
            >
              {downloading ? 'PRINTING…' : '→ DOWNLOAD YOUR CERTIFICATE'}
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="comic-underline font-accent text-[18px] text-[var(--news-blue)] transition-transform hover:translate-x-1 sm:text-[20px]"
            >
              → START OVER
            </button>
          </div>

          {/* Offscreen-ish certificate card for export (visible but styled as a card preview) */}
          <div
            ref={certRef}
            className="relative w-full max-w-md border-[3px] border-[var(--ink)] bg-[var(--paper)] p-6 shadow-[4px_4px_0_rgba(26,22,20,0.15)]"
            style={{ transform: 'rotate(-1deg)' }}
          >
            <HalftonePattern id="cert-halftone" opacity={0.1} />
            <div className="relative z-10">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono-zine text-[10px] tracking-[0.15em] text-[var(--news-blue)]">
                  CASE FILE 001
                </span>
                <span className="font-mono-zine text-[10px] tracking-[0.15em] text-[var(--halftone)]">
                  MMXXVI
                </span>
              </div>
              <div className="mb-3 border-b-2 border-[var(--comic-yellow)] pb-2">
                <h3 className="font-display text-[22px] leading-tight text-[var(--spidey-red)] sm:text-[26px]">
                  CERTIFIED SPIDER-MAN BIOLOGIST
                </h3>
              </div>
              <p className="mb-4 font-body text-[14px] leading-[1.6] text-[var(--ink)]">
                This certifies that the holder has examined all six biological systems of Peter Parker and understands how wall-crawling, web glands, and spider-sense could actually work.
              </p>
              <div className="flex items-end justify-between">
                <div>
                  <div className="mb-1 font-mono-zine text-[9px] tracking-[0.15em] text-[var(--halftone)]">
                    SIGNED
                  </div>
                  <div className="font-accent text-[14px] text-[var(--ink)]">
                    Case File Lab
                  </div>
                </div>
                <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
                  <polygon
                    points="20,2 23,14 36,14 25.5,21 29,34 20,26 11,34 14.5,21 4,14 17,14"
                    fill="#E9B840"
                    stroke="#1A1614"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div
                className="mt-4 inline-block border-2 border-[var(--stamp-red)] px-2 py-1 font-accent text-[11px] tracking-wide text-[var(--stamp-red)]"
                style={{ transform: 'rotate(-3deg)' }}
              >
                CASE CLOSED
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="absolute bottom-0 left-0 right-0 z-20 border-t border-dashed border-[var(--ink)]/40 px-4 py-3">
        <p className="text-center font-mono-zine text-[11px] tracking-[0.18em] text-[var(--ink)]">
          COVER TO COVER: CASE 001 · MMXXVI
        </p>
      </footer>
    </div>
  )
}
