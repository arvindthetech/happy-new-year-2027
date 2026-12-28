import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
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
import { trackEvent } from '../utils/analytics'
import { festiveAudio } from '../utils/audio'
import { readSenderFromSearch } from '../utils/share'

const BRASS_CONFETTI = ['#F5EFE2', '#E3C485', '#D9B878', '#B8914A']

function fireCardConfetti(): () => void {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (reducedMotion) return () => {}

  const endAt = Date.now() + 3400
  let cancelled = false

  confetti({
    particleCount: 55,
    spread: 72,
    origin: { y: 0.52 },
    colors: BRASS_CONFETTI,
    disableForReducedMotion: true,
  })

  const timer = window.setInterval(() => {
    if (cancelled || Date.now() >= endAt) {
      window.clearInterval(timer)
      return
    }
    confetti({
      particleCount: 20,
      angle: 62,
      spread: 52,
      origin: { x: 0.08, y: 0.62 },
      colors: BRASS_CONFETTI,
      disableForReducedMotion: true,
    })
    confetti({
      particleCount: 20,
      angle: 118,
      spread: 52,
      origin: { x: 0.92, y: 0.62 },
      colors: BRASS_CONFETTI,
      disableForReducedMotion: true,
    })
  }, 750)

  return () => {
    cancelled = true
    window.clearInterval(timer)
  }
}

export function OpenPage({
  onCelebrationChange,
}: {
  onCelebrationChange: (active: boolean) => void
}) {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const senderParam = readSenderFromSearch(searchParams.toString())
  const senderDisplay = senderParam || t.defaultSender

  const [showCard, setShowCard] = useState(false)
  const [envelopeOpen, setEnvelopeOpen] = useState(false)
  const [celebrating, setCelebrating] = useState(false)
  const [celebrated, setCelebrated] = useState(false)
  const cleanupConfettiRef = useRef<(() => void) | null>(null)
  const boostTimerRef = useRef<number | null>(null)

  useDocumentMeta(
    `Happy New Year 2027 — From ${senderDisplay}`,
    `Read your personal Happy New Year 2027 note from ${senderDisplay}.`,
  )

  const triggerCelebration = useCallback(() => {
    cleanupConfettiRef.current?.()
    if (boostTimerRef.current) window.clearTimeout(boostTimerRef.current)

    setCelebrating(true)
    setCelebrated(true)
    festiveAudio.playCelebrationChord()
    cleanupConfettiRef.current = fireCardConfetti()
    trackEvent('celebration_started')

    boostTimerRef.current = window.setTimeout(() => {
      setCelebrating(false)
    }, 3800)
  }, [])

  useEffect(() => {
    trackEvent('envelope_opened', { has_sender: Boolean(senderParam) })

    const openTimer = window.setTimeout(() => setEnvelopeOpen(true), 320)
    const cardTimer = window.setTimeout(() => {
      setShowCard(true)
      trackEvent('card_viewed', { has_sender: Boolean(senderParam) })
      // Gently celebrate right OVER the open card (no modal box swap!)
      window.setTimeout(() => triggerCelebration(), 650)
    }, 1550)

    return () => {
      window.clearTimeout(openTimer)
      window.clearTimeout(cardTimer)
    }
  }, [senderParam, triggerCelebration])

  useEffect(() => {
    onCelebrationChange(celebrating)
    return () => onCelebrationChange(false)
  }, [celebrating, onCelebrationChange])

  useEffect(() => {
    return () => {
      cleanupConfettiRef.current?.()
      if (boostTimerRef.current) window.clearTimeout(boostTimerRef.current)
    }
  }, [])

  return (
    <div className="relative z-10 flex min-h-dvh flex-col pb-28">
      <TopBar />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-5 sm:py-8">
        <AnimatePresence mode="wait">
          {!showCard ? (
            <motion.section
              key="stage-envelope"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.97 }}
              transition={{ duration: 0.42 }}
              className="flex flex-col items-center justify-center"
            >
              <EnvelopeCard
                isOpen={envelopeOpen}
                hintText={t.envelopeHint}
                addressLine={`${t.cardFromLabel} ${senderDisplay}`}
              />
            </motion.section>
          ) : (
            <motion.section
              key="stage-card"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="flex w-full flex-col items-center gap-6"
            >
              {/* Keepsake card stays visible while gold confetti celebrates right over it */}
              <GreetingCard
                senderName={senderDisplay}
                celebrated={celebrated}
                onReplay={triggerCelebration}
                onPassAlong={() => {
                  trackEvent('continue_to_create_click')
                  navigate('/create')
                }}
              />

              {/* Untouched Native Ad slot reveals calmly underneath after card settles */}
              <motion.div
                className="flex w-full justify-center"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.5 }}
              >
                <NativeAdSlot />
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter compact />
      {/* Untouched working bottom banner ad */}
      <StickyBannerAd placement="open_bottom" />
    </div>
  )
}
