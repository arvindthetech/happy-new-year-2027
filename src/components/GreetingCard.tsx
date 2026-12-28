import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

interface GreetingCardProps {
  senderName: string
  onCelebrate?: () => void
  showAction?: boolean
}

export function GreetingCard({ senderName, onCelebrate, showAction = false }: GreetingCardProps) {
  const { t } = useLanguage()

  return (
    <motion.article
      className="glass-panel relative w-full max-w-md overflow-hidden rounded-3xl px-6 py-8 text-center sm:px-9 sm:py-10"
      initial={{ opacity: 0, y: 34, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Subtle top shimmer */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5C76B]/80 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-[#F5C76B]/14 blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5C76B]/35 bg-[#F5C76B]/10"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.45 }}
        aria-hidden="true"
      >
        <Sparkles className="h-5 w-5 text-[#F5C76B]" />
      </motion.div>

      <h1 className="font-display gold-foil-text text-2xl font-bold tracking-[0.06em] sm:text-3xl leading-snug">
        {t.cardHeading}
      </h1>

      <p className="mt-3 text-sm font-medium text-slate-300 sm:text-base">{t.cardIntro}</p>

      <ul className="mt-6 space-y-2.5">
        {t.wishes.map((wish, idx) => (
          <motion.li
            key={wish}
            className="text-lg font-semibold tracking-wide text-[#FFF8E6] sm:text-xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + idx * 0.14, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {wish}
          </motion.li>
        ))}
      </ul>

      <motion.div
        className="mt-8 pt-6 border-t border-[#F5C76B]/22"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.5 }}
      >
        <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#F5C76B]/80">
          <Heart className="h-3.5 w-3.5 fill-[#F5C76B] text-[#F5C76B]" aria-hidden="true" />
          <span>{t.cardFromLabel}</span>
        </div>
        <p
          id="card-sender-name"
          className="mt-1.5 font-display text-2xl font-bold text-[#FFF3C9] break-words sm:text-3xl"
        >
          {senderName}
        </p>
      </motion.div>

      {showAction && onCelebrate && (
        <motion.button
          id="celebrate-continue-btn"
          type="button"
          onClick={onCelebrate}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.4 }}
          className="gold-btn mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold tracking-wide transition cursor-pointer"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>{t.continueBtn}</span>
        </motion.button>
      )}
    </motion.article>
  )
}
