import { motion } from 'framer-motion'
import { DiyaMotif } from './StationeryFlourish'

interface EnvelopeCardProps {
  isOpen?: boolean
  interactive?: boolean
  onOpen?: () => void
  hintText?: string
  senderLine?: string
  buttonAriaLabel?: string
}

/**
 * Joyful deep red & marigold-gold Indian envelope sealed with a golden emblem.
 */
export function EnvelopeCard({
  isOpen = false,
  interactive = false,
  onOpen,
  hintText,
  senderLine,
  buttonAriaLabel = 'खोलने के लिए यहाँ दबाएँ',
}: EnvelopeCardProps) {
  const envelopeVisual = (
    <div className="envelope-stage relative w-[min(90vw,340px)] h-[222px] select-none">
      <div
        className="pointer-events-none absolute -bottom-3 left-6 right-6 h-7 rounded-[50%] bg-[#6D131B]/28 blur-lg"
        aria-hidden="true"
      />

      {/* Envelope Body */}
      <div
        className="relative w-full h-full overflow-hidden rounded-2xl border-2 border-[#FFD54F] shadow-[0_18px_42px_rgba(109,19,27,0.28)]"
        style={{
          background: 'linear-gradient(160deg, #C62828 0%, #8E161A 100%)',
        }}
      >
        {/* Inner ivory greeting card rising out */}
        <motion.div
          className="absolute left-5 right-5 top-5 h-[176px] rounded-xl border-2 border-[#FFD54F] flex flex-col items-center justify-center gap-1.5 text-center shadow-lg bg-[#FFFDF7]"
          initial={{ y: 20, opacity: 0.96 }}
          animate={
            isOpen
              ? { y: -74, opacity: 1, scale: 1.03 }
              : { y: 20, opacity: 0.96, scale: 1 }
          }
          transition={{ duration: 0.8, delay: isOpen ? 0.3 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          <DiyaMotif className="h-8 w-10" />
          <p className="text-base font-bold text-[#9E1B1B]">शुभ नव वर्ष 2027</p>
        </motion.div>

        {/* Left fold */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #B71C1C 0%, #8E161A 100%)',
            clipPath: 'polygon(0 0, 52% 54%, 0 100%)',
          }}
        />
        {/* Right fold */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'linear-gradient(225deg, #C62828 0%, #7B1317 100%)',
            clipPath: 'polygon(100% 0, 48% 54%, 100% 100%)',
          }}
        />
        {/* Bottom fold */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'linear-gradient(0deg, #8E161A 0%, #B71C1C 100%)',
            clipPath: 'polygon(0 100%, 50% 47%, 100% 100%)',
          }}
        />

        {/* Gold fold lines */}
        <svg viewBox="0 0 340 222" className="pointer-events-none absolute inset-0 w-full h-full opacity-55" aria-hidden="true">
          <line x1="0" y1="222" x2="170" y2="104" stroke="#FFD54F" strokeWidth="1.4" />
          <line x1="340" y1="222" x2="170" y2="104" stroke="#FFD54F" strokeWidth="1.4" />
        </svg>

        {senderLine && !isOpen && (
          <p className="pointer-events-none absolute inset-x-4 bottom-3.5 z-[5] text-center text-sm font-semibold text-[#FFF8E1] truncate">
            {senderLine}
          </p>
        )}
      </div>

      {/* Top Flap */}
      <motion.div
        className="envelope-flap pointer-events-none absolute left-0 right-0 top-0 h-[122px] z-10"
        initial={{ rotateX: 0 }}
        animate={{ rotateX: isOpen ? -172 : 0 }}
        transition={{ duration: 0.68, ease: [0.32, 0.72, 0, 1] }}
      >
        <div
          className="relative w-full h-full rounded-t-2xl"
          style={{
            background: 'linear-gradient(180deg, #D32F2F 0%, #9E1B1B 100%)',
            clipPath: 'polygon(0 0, 100% 0, 50% 96%)',
            borderTop: '2px solid #FFD54F',
          }}
        />
      </motion.div>

      {/* Golden Saffron Festive Seal */}
      <motion.div
        className={`absolute left-1/2 top-[106px] -translate-x-1/2 -translate-y-1/2 z-20 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFF8E1] ${
          interactive && !isOpen ? 'festive-seal-pulse' : ''
        }`}
        style={{
          background: 'radial-gradient(circle at 35% 30%, #FFF3A8 0%, #FFD54F 48%, #FF9800 100%)',
        }}
        animate={
          isOpen
            ? { scale: [1, 1.15, 0.3], opacity: [1, 1, 0], y: -16 }
            : { scale: 1, opacity: 1, y: 0 }
        }
        transition={{ duration: 0.42 }}
        aria-hidden="true"
      >
        <DiyaMotif className="h-8 w-9" color="#8E161A" />
      </motion.div>
    </div>
  )

  return (
    <div className="flex flex-col items-center justify-center gap-4 px-3">
      {interactive && onOpen ? (
        <motion.button
          id="tap-heart-btn"
          type="button"
          onClick={onOpen}
          whileHover={{ y: -3, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          aria-label={buttonAriaLabel}
          className="cursor-pointer rounded-2xl bg-transparent p-0 border-0 focus-visible:outline-offset-8"
        >
          {envelopeVisual}
        </motion.button>
      ) : (
        envelopeVisual
      )}

      {hintText && (
        <p className="text-base font-semibold text-[#8E161A]">{hintText}</p>
      )}
    </div>
  )
}
