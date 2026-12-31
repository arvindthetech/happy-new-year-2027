import { motion } from 'framer-motion'
import { MailOpen, PenLine } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { EnvelopeCard } from '../components/EnvelopeCard'
import { SiteFooter } from '../components/SiteFooter'
import { DiyaMotif, FestiveDivider } from '../components/StationeryFlourish'
import { TopBar } from '../components/TopBar'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useLanguage } from '../hooks/useLanguage'
import { trackEvent } from '../utils/analytics'
import { festiveAudio } from '../utils/audio'
import { buildRouteWithPayload, readCardPayloadFromSearch } from '../utils/share'

export function LandingPage() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const payload = readCardPayloadFromSearch(searchParams.toString())
  const hasSender = Boolean(payload.from)

  useDocumentMeta(
    hasSender
      ? `${payload.from} ने आपको नव वर्ष 2027 की हार्दिक शुभकामनाएँ भेजी हैं`
      : 'नव वर्ष 2027 की हार्दिक शुभकामनाएँ | नाम के साथ नया साल ग्रीटिंग कार्ड',
    'नए साल की शुभकामनाएँ 2027 — अपना नाम और सुंदर शुभकामना संदेश जोड़कर हिंदी नव वर्ष ग्रीटिंग कार्ड बनाएँ और WhatsApp पर भेजें।',
  )

  useEffect(() => {
    trackEvent('landing_view', { has_sender: hasSender })
  }, [hasSender])

  const handleOpen = () => {
    festiveAudio.playOpenChime()
    trackEvent('heart_tap', { has_sender: hasSender })
    navigate(buildRouteWithPayload('/open', payload))
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <TopBar />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 py-6 text-center sm:py-10">
        {hasSender ? (
          <>
            <motion.div
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <DiyaMotif className="h-10 w-12" />
            </motion.div>

            <motion.h1
              className="mt-3 text-[clamp(1.85rem,6.5vw,2.85rem)] font-bold leading-[1.3] text-[#8E161A]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {t.heroTitle}
            </motion.h1>

            <FestiveDivider className="my-4" />

            <motion.p
              id="hero-subtitle"
              className="max-w-md text-lg font-semibold leading-relaxed text-[#4E1A1E] sm:text-xl"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.45 }}
            >
              {t.sharedHeroSubtitle(payload.from)}
            </motion.p>

            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.5 }}
            >
              <EnvelopeCard
                interactive
                onOpen={handleOpen}
                buttonAriaLabel={t.tapToOpen}
                senderLine={`भेजने वाला: ${payload.from}`}
              />
            </motion.div>

            <button
              type="button"
              onClick={handleOpen}
              className="festive-btn mt-6 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-8 py-3 text-base font-bold transition cursor-pointer"
            >
              <MailOpen className="h-5 w-5" aria-hidden="true" />
              <span>{t.tapToOpen}</span>
            </button>
          </>
        ) : (
          <>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
            >
              <DiyaMotif className="h-12 w-14" />
            </motion.div>

            <motion.h1
              className="mt-4 text-[clamp(2rem,7vw,3.1rem)] font-bold leading-[1.3] text-[#8E161A]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {t.heroTitle}
            </motion.h1>

            <FestiveDivider className="my-5" />

            <motion.p
              className="max-w-md text-[17px] font-medium leading-[1.75] text-[#4A2528] sm:text-lg"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.45 }}
            >
              {t.heroDescription}
            </motion.p>

            <motion.div
              className="mt-8 flex w-full max-w-xs flex-col items-center gap-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.45 }}
            >
              <Link
                id="hero-create-btn"
                to="/create"
                onClick={() => trackEvent('hero_create_click')}
                className="festive-btn inline-flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 text-lg font-bold tracking-wide transition"
              >
                <PenLine className="h-5 w-5" aria-hidden="true" />
                <span>{t.heroPrimaryBtn}</span>
              </Link>

              <p className="text-xs font-medium text-[#6B4B4E]">{t.heroFreeNote}</p>
            </motion.div>
          </>
        )}
      </main>

      <SiteFooter compact />
    </div>
  )
}
