import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { EnvelopeCard } from '../components/EnvelopeCard'
import { SiteFooter } from '../components/SiteFooter'
import { BrassDivider } from '../components/StationeryFlourish'
import { TopBar } from '../components/TopBar'
import { useCountdown } from '../hooks/useCountdown'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useLanguage } from '../hooks/useLanguage'
import { trackEvent } from '../utils/analytics'
import { festiveAudio } from '../utils/audio'
import { buildRouteWithSender, readSenderFromSearch } from '../utils/share'

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

export function LandingPage() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const countdown = useCountdown(2027)
  const sender = readSenderFromSearch(searchParams.toString())

  useDocumentMeta(
    sender ? `${sender} sent you a New Year 2027 card` : 'Happy New Year 2027',
    'Tap the wax seal to open your personal Happy New Year 2027 card.',
  )

  useEffect(() => {
    trackEvent('landing_view', { has_sender: Boolean(sender) })
  }, [sender])

  const handleOpen = () => {
    festiveAudio.playOpenChime()
    trackEvent('heart_tap', { has_sender: Boolean(sender) })
    navigate(buildRouteWithSender('/open', sender))
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <TopBar />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 py-6 text-center sm:py-8">
        {/* Quiet editorial countdown line */}
        <motion.p
          className="text-xs font-medium uppercase tracking-[0.22em] text-[#C9C1B2] tabular-nums"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {countdown.reached
            ? t.newYearHere
            : `${t.countdownLabel} · ${countdown.days}${t.days} ${pad(countdown.hours)}${t.hours} ${pad(countdown.minutes)}${t.mins} ${pad(countdown.seconds)}${t.secs}`}
        </motion.p>

        {/* Open Editorial Display Title (no box around it) */}
        <motion.div
          className="mt-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="editorial-heading text-[clamp(2.35rem,8vw,4rem)] font-semibold leading-[1.06]">
            {t.heroTitle}{' '}
            <span className="italic text-[#E3C485]">{t.heroYear}</span>
          </h1>
        </motion.div>

        <BrassDivider className="mt-5 mb-5" />

        {/* Warm human line */}
        <motion.p
          id="hero-subtitle"
          className="max-w-md text-base leading-relaxed text-[#E7E0D2] sm:text-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          {sender ? t.heroSubtitlePersonalized(sender) : t.heroSubtitleGeneric}
        </motion.p>

        {/* Tactile Wax-Sealed Envelope right on the landing page */}
        <motion.div
          className="mt-9 sm:mt-10"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <EnvelopeCard
            interactive
            onOpen={handleOpen}
            buttonAriaLabel={t.tapToOpen}
            addressLine={sender ? `${t.cardFromLabel} ${sender}` : undefined}
          />
        </motion.div>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-6 min-h-[44px] px-4 text-sm font-medium tracking-[0.08em] text-[#E3C485] underline decoration-[#D9B878]/45 underline-offset-4 transition hover:text-[#F5EFE2] cursor-pointer"
        >
          {t.tapToOpen}
        </button>

        <p className="mt-1 text-xs text-[#9C968B]">{t.noAdsPromise}</p>
      </main>

      <SiteFooter compact />
    </div>
  )
}
