import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

interface EnvelopeCardProps {
  isOpen?: boolean
  interactive?: boolean
  onOpen?: () => void
  hintText?: string
  addressLine?: string
  buttonAriaLabel?: string
}

/**
 * Tactile woven midnight-linen envelope sealed with an embossed crimson wax seal.
 * Used both as the interactive hero centerpiece on `/` and during the unsealing
 * transition on `/open`.
 */
export function EnvelopeCard({
  isOpen = false,
  interactive = false,
  onOpen,
  hintText,
  addressLine,
  buttonAriaLabel = 'Tap the wax seal to open',
}: EnvelopeCardProps) {
  const envelopeVisual = (
    <div className="envelope-stage relative w-[min(90vw,356px)] h-[232px] select-none">
      {/* Grounded contact shadow */}
      <div
        className="pointer-events-none absolute -bottom-3 left-6 right-6 h-8 rounded-[50%] bg-black/55 blur-xl"
        aria-hidden="true"
      />

      {/* Envelope Back Body */}
      <div
        className="linen-weave relative w-full h-full overflow-hidden rounded-lg border border-[#D9B878]/32 shadow-[0_24px_55px_rgba(0,0,0,0.62)]"
        style={{
          backgroundColor: '#182130',
          backgroundImage:
            'linear-gradient(162deg, #1d2738 0%, #141c29 62%, #101622 100%)',
        }}
      >
        {/* Inner cream letter peeking out as the flap lifts */}
        <motion.div
          className="linen-weave absolute left-5 right-5 top-5 h-[182px] rounded-md border border-[#D9B878]/55 flex flex-col items-center justify-center gap-1.5 text-center shadow-lg"
          style={{
            background: 'linear-gradient(165deg, #f7f1e3 0%, #ece0c7 100%)',
          }}
          initial={{ y: 24, opacity: 0.94 }}
          animate={
            isOpen
              ? { y: -76, opacity: 1, scale: 1.02 }
              : { y: 24, opacity: 0.94, scale: 1 }
          }
          transition={{ duration: 0.85, delay: isOpen ? 0.34 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#7a6440]">
            01 · 01 · 2027
          </span>
          <p className="font-display text-2xl font-semibold text-[#1f1c17]">
            Happy New Year
          </p>
        </motion.div>

        {/* Left fold */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #1e293b 0%, #151e2c 100%)',
            clipPath: 'polygon(0 0, 52% 54%, 0 100%)',
          }}
        />
        {/* Right fold */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'linear-gradient(225deg, #212d40 0%, #141c29 100%)',
            clipPath: 'polygon(100% 0, 48% 54%, 100% 100%)',
          }}
        />
        {/* Bottom fold */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'linear-gradient(0deg, #151d2b 0%, #1c2637 100%)',
            clipPath: 'polygon(0 100%, 50% 47%, 100% 100%)',
          }}
        />

        {/* Delicate brass hairline fold seams */}
        <svg
          viewBox="0 0 356 232"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
          aria-hidden="true"
        >
          <line x1="0" y1="232" x2="178" y2="109" stroke="#D9B878" strokeWidth="0.9" />
          <line x1="356" y1="232" x2="178" y2="109" stroke="#D9B878" strokeWidth="0.9" />
          <line x1="0" y1="0" x2="178" y2="118" stroke="#D9B878" strokeWidth="0.6" opacity="0.45" />
          <line x1="356" y1="0" x2="178" y2="118" stroke="#D9B878" strokeWidth="0.6" opacity="0.45" />
        </svg>

        {/* Quiet postage stamp / year corner mark when closed */}
        {!isOpen && (
          <div
            className="pointer-events-none absolute right-3.5 top-3.5 z-[5] rounded-[2px] border border-dashed border-[#D9B878]/45 px-2 py-1 text-[9px] font-medium tracking-[0.18em] text-[#D9B878]/75"
            aria-hidden="true"
          >
            2027
          </div>
        )}

        {/* Quiet address line on bottom of envelope */}
        {addressLine && !isOpen && (
          <p className="pointer-events-none absolute inset-x-4 bottom-4 z-[5] text-center font-handwritten text-xl text-[#F5EFE2]/82 truncate">
            {addressLine}
          </p>
        )}
      </div>

      {/* Animated Top Flap */}
      <motion.div
        className="envelope-flap pointer-events-none absolute left-0 right-0 top-0 h-[126px] z-10"
        initial={{ rotateX: 0 }}
        animate={{ rotateX: isOpen ? -172 : 0 }}
        transition={{ duration: 0.72, ease: [0.32, 0.72, 0, 1] }}
      >
        <div
          className="linen-weave w-full h-full rounded-t-lg shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
          style={{
            background: 'linear-gradient(180deg, #222e42 0%, #172030 100%)',
            clipPath: 'polygon(0 0, 100% 0, 50% 96%)',
            borderTop: '1px solid rgba(217, 184, 120, 0.42)',
          }}
        />
      </motion.div>

      {/* Embossed Crimson Wax Seal */}
      <motion.div
        className={`absolute left-1/2 top-[110px] -translate-x-1/2 -translate-y-1/2 z-20 flex h-[62px] w-[62px] items-center justify-center rounded-full border border-[#c66863]/55 ${
          interactive && !isOpen ? 'wax-seal-pulse' : ''
        }`}
        style={{
          background:
            'radial-gradient(circle at 34% 28%, #b33b41 0%, #8d292f 56%, #5a151a 100%)',
          boxShadow:
            '0 10px 24px rgba(0,0,0,0.52), inset 0 2px 5px rgba(255,215,205,0.22), inset 0 -3px 6px rgba(40,8,10,0.6)',
        }}
        animate={
          isOpen
            ? { scale: [1, 1.14, 0.35], opacity: [1, 1, 0], y: -18 }
            : { scale: 1, opacity: 1, y: 0 }
        }
        transition={{ duration: 0.45 }}
        aria-hidden="true"
      >
        <div className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#F5EFE2]/22">
          <Heart className="h-5 w-5 fill-[#E8CE96]/90 text-[#E8CE96]/90" />
        </div>
      </motion.div>
    </div>
  )

  return (
    <div className="flex flex-col items-center justify-center gap-5 px-3">
      {interactive && onOpen ? (
        <motion.button
          id="tap-heart-btn"
          type="button"
          onClick={onOpen}
          whileHover={{ y: -3, scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          aria-label={buttonAriaLabel}
          className="cursor-pointer rounded-lg bg-transparent p-0 border-0 focus-visible:outline-offset-8"
        >
          {envelopeVisual}
        </motion.button>
      ) : (
        envelopeVisual
      )}

      {hintText && (
        <motion.p
          className="text-sm font-medium tracking-wide text-[#D9B878]"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {hintText}
        </motion.p>
      )}
    </div>
  )
}
