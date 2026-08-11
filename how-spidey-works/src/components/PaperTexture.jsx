export default function PaperTexture({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full opacity-[0.35]" preserveAspectRatio="none">
        <defs>
          <filter id="paper-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="4"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.55
                      0 0 0 0 0.45
                      0 0 0 0 0.3
                      0 0 0 0.18 0"
              in="noise"
              result="colored"
            />
            <feBlend in="SourceGraphic" in2="colored" mode="multiply" />
          </filter>
          <radialGradient id="paper-yellowing" cx="50%" cy="50%" r="75%">
            <stop offset="0%" stopColor="#F1E6C7" stopOpacity="0" />
            <stop offset="55%" stopColor="#E8D9A8" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#C9B27A" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" filter="url(#paper-grain)" fill="#F1E6C7" />
        <rect width="100%" height="100%" fill="url(#paper-yellowing)" />
      </svg>

      {/* Scattered stains for character */}
      <div className="absolute left-[8%] top-[18%] h-16 w-24 rotate-[-12deg] rounded-[40%] bg-[#8B7355]/[0.06] blur-[2px]" />
      <div className="absolute right-[12%] top-[62%] h-10 w-14 rotate-[8deg] rounded-[45%] bg-[#A03B2C]/[0.05] blur-[1px]" />
      <div className="absolute bottom-[14%] left-[40%] h-8 w-20 rotate-[-3deg] rounded-[50%] bg-[#2C4A6B]/[0.04] blur-[1px]" />
      <div className="absolute right-[28%] top-[10%] h-6 w-6 rounded-full bg-[#8B7355]/[0.07]" />
    </div>
  )
}
