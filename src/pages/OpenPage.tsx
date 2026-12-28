import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { EnvelopeCard } from '../components/EnvelopeCard'
import { GreetingCard } from '../components/GreetingCard'
import { NativeAdSlot } from '../components/NativeAdSlot'
import { SiteFooter } from '../components/SiteFooter'
import { StickyBannerAd } from '../components/StickyBannerAd'
import { TopBar } from '../components/TopBar'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useLanguage } from '../hooks/useLanguage'
import type { OpenStage } from '../types/app'
import { trackEvent } from '../utils/analytics'
import { festiveAudio } from '../utils/audio'
import { readSenderFromSearch } from '../utils/share'

const GOLD_PALETTE = ['#FFF3C9', '#F5C76B', '#C98F2D', '#93C5FD', '#C4B5FD', '#FFFFFF']

function fireCelebrationBursts(): () => void {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (reducedMotion) return () => {}

  const endAt = Date.now() + 4500
  let cancelled = false

  const initial = () => {
    confetti({
      particleCount: 70,
      spread: 78,
      origin: { y: 0.6 },
      colors: GOLD_PALETTE,
      disableForReducedMotion: true,
    })
  }
  initial()

  const timer = window.setInterval(() => {
    if (cancelled || Date.now() >= endAt) {
      window.clearInterval(timer)
      return
    }
    confetti({
      particleCount: 28,
      angle: 60,
      spread: 58,
      origin: { x: 0.05, y: 0.65 },
      colors: GOLD_PALETTE,
      disableForReducedMotion: true,
    })
    confetti({
      particleCount: 28,
      angle: 120,
      spread: 58,
      origin: { x: 0.95, y: 0.65 },
      colors: GOLD_PALETTE,
      disableForReducedMotion: true,
    })
  }, 680)

  return () => {
    cancelled = true
    window.clearInterval(timer)
  }
}

export function OpenPage({ onCelebrationChange }: { onCelebrationChange: (active: boolean) => void }) {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const senderParam = readSenderFromSearch(searchParams.toString())
  const senderDisplay = senderParam || t.defaultSender

  const [stage, setStage] = useState<OpenStage>('envelope')
  const [envelopeOpen, setEnvelopeOpen] = useState(false)
  const cleanupConfettiRef = useRef<(() => void) | null>(null)

  useDocumentMeta(
    `Happy New Year 2027 from ${senderDisplay}`,
    `Open your warm personalized Happy New Year 2027 greeting from ${senderDisplay}.`,
  )

  useEffect(() => {
    trackEvent('envelope_opened', { has_sender: Boolean(senderParam) })

    // Smooth sequence: seal breaks -> flap opens -> greeting card rises
    const openTimer = window.setTimeout(() => setEnvelopeOpen(true), 420)
    const cardTimer = window.setTimeout(() => {
      setStage('card')
      trackEvent('card_viewed', { has_sender: Boolean(senderParam) })
    }, 1850)

    return () => {
      window.clearTimeout(openTimer)
      window.clearTimeout(cardTimer)
    }
  }, [senderParam])

  useEffect(() => {
    onCelebrationChange(stage === 'celebration')
    return () => onCelebrationChange(false)
  }, [stage, onCelebrationChange])

  useEffect(() => {
    return () => {
      cleanupConfettiRef.current?.()
    }
  }, [])

  const startCelebration = useCallback(() => {
    cleanupConfettiRef.current?.()
    setStage('celebration')
    festiveAudio.playCelebrationChord()
    cleanupConfettiRef.current = fireCelebrationBursts()
    trackEvent('celebration_started')
  }, [])

  const goToContinue = useCallback(() => {
    cleanupConfettiRef.current?.()
    setStage('continue')
    trackEvent('continue_screen_view')
  }, [])

  // Auto-advance from Celebration after 5s maximum (zero friction)
  useEffect(() => {
    if (stage !== 'celebration') return
    const timer = window.setTimeout(goToContinue, 5000)
    return () => window.clearTimeout(timer)
  }, [stage, goToContinue])

  return (
    <div className="relative z-10 flex min-h-dvh flex-col pb-24">
      <TopBar />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-6 sm:py-8">
        <AnimatePresence mode="wait">
          {stage === 'envelope' && (
            <motion.section
              key="stage-envelope"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center justify-center"
            >
              <EnvelopeCard
                isOpen={envelopeOpen}
                hintText={t.envelopeHint}
                openingText={t.openingText}
              />
            </motion.section>
          )}

          {stage === 'card' && (
            <motion.section
              key="stage-card"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="flex w-full flex-col items-center"
            >
              <GreetingCard
                senderName={senderDisplay}
                showAction
                onCelebrate={startCelebration}
              />
            </motion.section>
          )}

          {stage === 'celebration' && (
            <motion.section
              key="stage-celebration"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="glass-panel w-full max-w-md rounded-3xl px-6 py-10 text-center sm:px-9"
            >
              <motion.div
                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5C76B]/20 border border-[#F5C76B]/45"
                animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              >
                <Sparkles className="h-8 w-8 text-[#F5C76B]" aria-hidden="true" />
              </motion.div>

              <h1 className="font-display gold-foil-text text-3xl font-bold tracking-wide sm:text-4xl">
                {t.celebrationTitle}
              </h1>
              <p className="mt-3 text-sm text-slate-200 sm:text-base leading-relaxed">
                {t.celebrationSubtitle}
              </p>

              {/* Soft progress bar matching 5s celebration cap */}
              <div className="mt-7 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#F5C76B] to-[#FFF3C9]"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 5, ease: 'linear' }}
                />
              </div>

              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={startCelebration}
                  className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.replayBtn}</span>
                </button>
                <button
                  id="skip-celebration-btn"
                  type="button"
                  onClick={goToContinue}
                  className="gold-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold cursor-pointer"
                >
                  <span>{t.continueBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.section>
          )}

          {stage === 'continue' && (
            <motion.section
              key="stage-continue"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex w-full flex-col items-center gap-5"
            >
              {/* Primary action: Create Your Own */}
              <div className="glass-panel w-full max-w-md rounded-3xl px-6 py-7 text-center sm:px-8">
                <h1 className="font-display text-2xl font-bold text-[#FFF3C9] sm:text-3xl">
                  {t.nowYourTurnTitle}
                </h1>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {t.nowYourTurnSubtitle}
                </p>

                <button
                  id="go-create-btn"
                  type="button"
                  onClick={() => {
                    trackEvent('continue_to_create_click')
                    navigate('/create')
                  }}
                  className="gold-btn mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold tracking-wide transition cursor-pointer"
                >
                  <span>{t.createBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Screen 5: ONE clean native ad / affiliate slot ONLY after the celebration */}
              <NativeAdSlot />
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter compact />
      <StickyBannerAd placement="open_bottom" />
    </div>
  )
}
