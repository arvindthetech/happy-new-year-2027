/**
 * Traditional Indian festive SVG motifs: glowing brass diya & marigold divider.
 */

export function DiyaMotif({ className = '', color = '#C62828' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 64 56" width="44" height="38" fill="none" aria-hidden="true" className={className}>
      <path
        d="M32 4C36 13 42 18 42 25C42 30.8 37.6 34.5 32 34.5C26.4 34.5 22 30.8 22 25C22 18 28 13 32 4Z"
        fill="#FF9800"
      />
      <path
        d="M32 13C34.6 18 37.5 21 37.5 25C37.5 28.4 35.1 30.8 32 30.8C28.9 30.8 26.5 28.4 26.5 25C26.5 21 29.4 18 32 13Z"
        fill="#FFD54F"
      />
      <path
        d="M32 20C33.4 22.8 34.8 24.4 34.8 26.2C34.8 27.8 33.6 29 32 29C30.4 29 29.2 27.8 29.2 26.2C29.2 24.4 30.6 22.8 32 20Z"
        fill="#FFFDE7"
      />
      <path d="M10 36C10 45 20.2 52 32 52C43.8 52 54 45 54 36H10Z" fill={color} />
      <path d="M14 36H50" stroke="#FFD54F" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function FestiveDivider({ className = '', barClass = 'bg-[#D99B16]/55' }: { className?: string; barClass?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-[1.5px] w-12 rounded-full ${barClass}`} />
      <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-[#FF9800]" />
      <span className={`h-[1.5px] w-12 rounded-full ${barClass}`} />
    </div>
  )
}
