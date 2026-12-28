import { motion } from 'framer-motion'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { BrassDivider, CornerOrnament } from './StationeryFlourish'

interface GreetingCardProps {
  senderName: string
  celebrated: boolean
  onPassAlong: () => void
  onReplay: () => void
}

/**
 * Editorial midnight-linen keepsake card with double brass frame, hand-drawn
 * corner ornaments, a warm 3-line human letter (2A), and handwritten ink signature.
 */
export function GreetingCard({
  senderName,
  celebrated,
  onPassAlong,
  onReplay,
}: GreetingCardProps) {
  const { t } = useLanguage()

  return (
    <motion.article
      className="stationery-card linen-weave relative w-full max-w-md rounded-xl px-7 py-9 text-center sm:px-10 sm:py-11"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <CornerOrnament position="tl" />
      <CornerOrnament position="tr" />
      <CornerOrnament position="bl" />
      <CornerOrnament position="br" />

      <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#D9B878]/90">
        {t.cardEyebrow}
      </p>

      <h1 className="editorial-heading mt-3 text-3xl font-semibold leading-tight sm:text-[2.2rem]">
        {t.cardHeading}
      </h1>

      <BrassDivider className="my-5" />

      {/* 2A: Warm 3-line human letter with comfortable reading size for all ages */}
      <div className="space-y-4 text-left text-[16px] leading-[1.7] text-[#EDE6D6] sm:text-center sm:text-[16.5px]">
        {t.letterParagraphs.map((para, idx) => (
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 + idx * 0.16, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {para}
          </motion.p>
        ))}
      </div>

      {/* Handwritten ink sign-off */}
      <motion.div
        className="mt-8 border-t border-[#D9B878]/20 pt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <p className="font-display text-base italic text-[#C9C1B2]">{t.cardClosing}</p>
        <p
          id="card-sender-name"
          className="font-handwritten mt-1 text-4xl font-semibold leading-tight text-[#E8CE96] break-words sm:text-[2.6rem]"
        >
          — {senderName}
        </p>
      </motion.div>

      {/* Primary action stays right on the card (no modal box swap!) */}
      <motion.div
        className="mt-8 flex flex-col items-center gap-3"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.45 }}
      >
        <button
          id="go-create-btn"
          type="button"
          onClick={onPassAlong}
          className="brass-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold tracking-wide transition cursor-pointer"
        >
          <span>{t.celebrateBtn}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        {celebrated && (
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#C9C1B2] transition hover:text-[#E3C485] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.replayBtn}</span>
          </button>
        )}
      </motion.div>
    </motion.article>
  )
}
