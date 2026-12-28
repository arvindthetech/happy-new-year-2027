import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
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
    sender ? `${sender} sent you a New Year 2027 surprise` : 'Happy New Year 2027 Surprise',
    'Tap the golden heart to open your magical Happy New Year 2027 greeting card and share with friends on WhatsApp.',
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

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 py-6 text-center sm:py-10">
        {/* Subtle countdown capsule */}
        <motion.div
          className="glass-pill mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-[#FFF3C9]/90"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F5C76B]" aria-hidden="true" />
          {countdown.reached ? (
            <span>{t.newYearHere}</span>
          ) : (
            <span className="tabular-nums tracking-wide">
              {t.countdownLabel} · {countdown.days}
              {t.days} {pad(countdown.hours)}
              {t.hours} {pad(countdown.minutes)}
              {t.mins} {pad(countdown.seconds)}
              {t.secs}
            </span>
          )}
        </motion.div>

        {/* Big Hero Headline */}
        <motion.h1
          className="font-display gold-foil-text text-[clamp(2.25rem,8.5vw,4.5rem)] font-bold leading-[1.08] tracking-[0.06em] drop-shadow-[0_12px_32px_rgba(245,199,107,0.25)]"
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {t.heroTitle}
        </motion.h1>

        {/* Personalized subtitle */}
        <motion.p
          id="hero-subtitle"
          className="mt-5 max-w-md text-base font-medium leading-relaxed text-slate-200 sm:text-lg"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55 }}
        >
          {sender ? t.heroSubtitlePersonalized(sender) : t.heroSubtitleGeneric}
        </motion.p>

        {/* Large Animated Heart Button */}
        <motion.div
          className="relative mt-11 flex flex-col items-center sm:mt-12"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.32, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="heart-pulse-ring pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(245,199,107,0.45)_0%,transparent_72%)]"
            aria-hidden="true"
          />

          <motion.button
            id="tap-heart-btn"
            type="button"
            onClick={handleOpen}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            className="relative flex h-32 w-32 items-center justify-center rounded-full shadow-[0_20px_55px_rgba(245,199,107,0.42)] cursor-pointer sm:h-36 sm:w-36"
            style={{
              background: 'radial-gradient(circle at 32% 26%, #fff5d1 0%, #f5c76b 50%, #c98f2d 100%)',
              border: '2px solid rgba(255, 255, 255, 0.55)',
            }}
            aria-label={t.tapToOpen}
          >
            <motion.span
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Heart
                className="h-14 w-14 fill-[#5c3603] text-[#5c3603] drop-shadow-sm sm:h-16 sm:w-16"
                aria-hidden="true"
              />
            </motion.span>
          </motion.button>

          <button
            type="button"
            onClick={handleOpen}
            className="mt-5 text-sm font-semibold tracking-[0.14em] uppercase text-[#FFF3C9] transition hover:text-white cursor-pointer"
          >
            {t.tapToOpen}
          </button>
        </motion.div>

        <p className="mt-6 text-xs text-slate-400">{t.noAdsPromise}</p>
      </main>

      <SiteFooter compact />
    </div>
  )
}
