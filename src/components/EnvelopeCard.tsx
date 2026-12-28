import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'

interface EnvelopeCardProps {
  isOpen: boolean
  hintText: string
  openingText: string
}

export function EnvelopeCard({ isOpen, hintText, openingText }: EnvelopeCardProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 px-4">
      <div className="envelope-stage relative w-[min(90vw,340px)] h-[228px]">
        {/* Ambient golden halo beneath envelope */}
        <motion.div
          className="absolute -inset-4 rounded-3xl bg-[radial-gradient(circle,rgba(245,199,107,0.32)_0%,transparent_70%)] blur-2xl"
          animate={{ opacity: isOpen ? 0.95 : 0.45, scale: isOpen ? 1.08 : 0.96 }}
          transition={{ duration: 0.9 }}
          aria-hidden="true"
        />

        {/* Envelope Back Body */}
        <div
          className="relative w-full h-full rounded-2xl overflow-hidden border border-[#F5C76B]/30 shadow-[0_28px_60px_rgba(0,0,0,0.65)]"
          style={{
            background: 'linear-gradient(160deg, #13214b 0%, #0a122c 65%, #070b1f 100%)',
          }}
        >
          {/* Inner cream/gold letter peeking out as flap opens */}
          <motion.div
            className="absolute left-5 right-5 top-4 h-[184px] rounded-xl border border-[#F5C76B]/55 flex flex-col items-center justify-center gap-2 text-center shadow-xl"
            style={{
              background: 'linear-gradient(165deg, #fff9e6 0%, #f8e5b2 55%, #ebd08c 100%)',
            }}
            initial={{ y: 22, opacity: 0.92 }}
            animate={
              isOpen
                ? { y: -76, opacity: 1, scale: 1.03 }
                : { y: 22, opacity: 0.92, scale: 1 }
            }
            transition={{ duration: 0.85, delay: isOpen ? 0.36 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            <Sparkles className="h-5 w-5 text-[#9a6a18]" aria-hidden="true" />
            <p className="font-display text-lg font-bold tracking-wider text-[#3b2504]">
              2027
            </p>
            <p className="text-xs font-medium text-[#6e4a10]">{openingText}</p>
          </motion.div>

          {/* Left fold */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(25,42,92,0.96) 0%, rgba(11,18,44,0.98) 100%)',
              clipPath: 'polygon(0 0, 52% 54%, 0 100%)',
            }}
          />
          {/* Right fold */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(225deg, rgba(30,48,102,0.96) 0%, rgba(10,16,38,0.98) 100%)',
              clipPath: 'polygon(100% 0, 48% 54%, 100% 100%)',
            }}
          />
          {/* Bottom fold */}
          <div
            className="absolute inset-0 pointer-events-none border-t border-white/10"
            style={{
              background: 'linear-gradient(0deg, #0d1636 0%, #172554 100%)',
              clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
            }}
          />
          {/* Gold hairline seam accents */}
          <svg
            viewBox="0 0 340 228"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
            aria-hidden="true"
          >
            <line x1="0" y1="228" x2="170" y2="110" stroke="#F5C76B" strokeWidth="1" />
            <line x1="340" y1="228" x2="170" y2="110" stroke="#F5C76B" strokeWidth="1" />
          </svg>
        </div>

        {/* Animated Top Flap */}
        <motion.div
          className="envelope-flap absolute left-0 right-0 top-0 h-[126px] pointer-events-none z-10"
          initial={{ rotateX: 0 }}
          animate={{ rotateX: isOpen ? -172 : 0 }}
          transition={{ duration: 0.72, ease: [0.32, 0.72, 0, 1] }}
        >
          <div
            className="w-full h-full rounded-t-2xl shadow-lg"
            style={{
              background: 'linear-gradient(180deg, #1e3168 0%, #121f46 100%)',
              clipPath: 'polygon(0 0, 100% 0, 50% 96%)',
              borderTop: '1px solid rgba(255,243,201,0.35)',
            }}
          />
        </motion.div>

        {/* Golden Wax Heart Seal */}
        <motion.div
          className="absolute left-1/2 top-[108px] -translate-x-1/2 -translate-y-1/2 z-20 flex h-16 w-16 items-center justify-center rounded-full shadow-[0_10px_28px_rgba(245,199,107,0.5)]"
          style={{
            background: 'radial-gradient(circle at 32% 28%, #fff3c9 0%, #f5c76b 52%, #b67d1e 100%)',
            border: '2px solid rgba(255,255,255,0.45)',
          }}
          animate={
            isOpen
              ? { scale: [1, 1.18, 0.4], opacity: [1, 1, 0], y: -22 }
              : { scale: [1, 1.06, 1], opacity: 1, y: 0 }
          }
          transition={{ duration: isOpen ? 0.48 : 1.8, repeat: isOpen ? 0 : Infinity }}
          aria-hidden="true"
        >
          <Heart className="h-7 w-7 fill-[#593805] text-[#593805]" />
        </motion.div>
      </div>

      <motion.p
        className="text-sm font-medium tracking-wide text-[#FFF3C9]/85"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {hintText}
      </motion.p>
    </div>
  )
}
