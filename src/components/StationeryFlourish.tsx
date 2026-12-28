/**
 * Hand-drawn style hairline corner ornaments & quiet botanical divider.
 * Replaces generic Sparkles icons across the greeting stationery.
 */

export function CornerOrnament({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const transforms: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: 'top-4 left-4',
    tr: 'top-4 right-4 -scale-x-100',
    bl: 'bottom-4 left-4 -scale-y-100',
    br: 'bottom-4 right-4 -scale-x-100 -scale-y-100',
  }

  return (
    <svg
      viewBox="0 0 28 28"
      width="22"
      height="22"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute opacity-65 ${transforms[position]}`}
    >
      <path d="M1 27V7C1 3.686 3.686 1 7 1H27" stroke="#D9B878" strokeWidth="1" />
      <path d="M6 16C6 10.477 10.477 6 16 6" stroke="#D9B878" strokeWidth="0.75" opacity="0.6" />
      <circle cx="5.5" cy="5.5" r="1.35" fill="#D9B878" />
    </svg>
  )
}

export function BrassDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 bg-[#D9B878]/35" />
      <svg viewBox="0 0 16 16" width="11" height="11" fill="none">
        <path
          d="M8 1L9.6 6.4L15 8L9.6 9.6L8 15L6.4 9.6L1 8L6.4 6.4L8 1Z"
          stroke="#D9B878"
          strokeWidth="1"
          fill="rgba(217,184,120,0.18)"
        />
      </svg>
      <span className="h-px w-10 bg-[#D9B878]/35" />
    </div>
  )
}
