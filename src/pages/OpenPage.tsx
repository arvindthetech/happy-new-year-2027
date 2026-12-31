import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, MessageCircle, PenLine, RotateCcw } from 'lucide-react'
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
import { downloadGreetingCardPng } from '../utils/cardCanvas'
import {
  buildGreetingUrl,
  buildWhatsAppShareUrl,
  readCardPayloadFromSearch,
} from '../utils/share'

const FESTIVE_CONFETTI = ['#C62828', '#FF9800', '#FFD54F', '#FFF8E1', '#8E161A']

function fireFestiveConfetti(): () => void {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (reducedMotion) return () => {}

  const endAt = Date.now() + 3400
  let cancelled = false

  confetti({
    particleCount: 55,
    spread: 74,
    origin: { y: 0.55 },
    colors: FESTIVE_CONFETTI,
    disableForReducedMotion: true,
  })

  const timer = window.setInterval(() => {
    if (cancelled || Date.now() >= endAt) {
      window.clearInterval(timer)
      return
    }
    confetti({
      particleCount: 22,
      angle: 60,
      spread: 55,
      origin: { x: 0.06, y: 0.65 },
      colors: FESTIVE_CONFETTI,
      disableForReducedMotion: true,
    })
    confetti({
      particleCount: 22,
      angle: 120,
      spread: 55,
      origin: { x: 0.94, y: 0.65 },
      colors: FESTIVE_CONFETTI,
      disableForReducedMotion: true,
    })
  }, 760)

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
  const { lang, t } = useLanguage()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const payload = readCardPayloadFromSearch(searchParams.toString())
  const senderDisplay = payload.from || t.defaultSender

  const [showCard, setShowCard] = useState(false)
  const [envelopeOpen, setEnvelopeOpen] = useState(false)
  const [celebrating, setCelebrating] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const cleanupConfettiRef = useRef<(() => void) | null>(null)
  const boostTimerRef = useRef<number | null>(null)

  useDocumentMeta(
    `${senderDisplay} की ओर से नव वर्ष 2027 की हार्दिक शुभकामनाएँ`,
    `खोलकर देखें ${senderDisplay} का नव वर्ष 2027 शुभकामना कार्ड।`,
  )

  const triggerCelebration = useCallback(() => {
    cleanupConfettiRef.current?.()
    if (boostTimerRef.current) window.clearTimeout(boostTimerRef.current)

    setCelebrating(true)
    festiveAudio.playCelebrationChord()
    cleanupConfettiRef.current = fireFestiveConfetti()
    trackEvent('celebration_started')

    boostTimerRef.current = window.setTimeout(() => {
      setCelebrating(false)
    }, 3600)
  }, [])

  useEffect(() => {
    trackEvent('envelope_opened', { has_sender: Boolean(payload.from) })

    const openTimer = window.setTimeout(() => setEnvelopeOpen(true), 280)
    const cardTimer = window.setTimeout(() => {
      setShowCard(true)
      trackEvent('card_viewed', { has_sender: Boolean(payload.from) })
      window.setTimeout(() => triggerCelebration(), 500)
    }, 1450)

    return () => {
      window.clearTimeout(openTimer)
      window.clearTimeout(cardTimer)
    }
  }, [payload.from, triggerCelebration])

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

  const shareUrl = buildGreetingUrl({ ...payload, from: senderDisplay })
  const whatsappUrl = buildWhatsAppShareUrl(senderDisplay, shareUrl, lang)

  const handleDownload = async () => {
    setDownloading(true)
    const ok = await downloadGreetingCardPng({ ...payload, from: senderDisplay })
    setDownloading(false)
    if (ok) {
      setDownloaded(true)
      trackEvent('download_card_click', { placement: 'open' })
      window.setTimeout(() => setDownloaded(false), 2600)
    }
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col pb-28">
      <TopBar />

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 py-5 sm:py-7">
        <AnimatePresence mode="wait">
          {!showCard ? (
            <motion.section
              key="stage-envelope"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center py-6"
            >
              <EnvelopeCard
                isOpen={envelopeOpen}
                hintText={t.envelopeHint}
                senderLine={`भेजने वाला: ${senderDisplay}`}
              />
            </motion.section>
          ) : (
            <motion.section
              key="stage-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48 }}
              className="flex w-full flex-col items-center gap-5"
            >
              <GreetingCard payload={{ ...payload, from: senderDisplay }} />

              {/* Large 40+-friendly action buttons */}
              <div className="w-full max-w-md space-y-3">
                <button
                  id="go-create-btn"
                  type="button"
                  onClick={() => {
                    trackEvent('continue_to_create_click')
                    navigate('/create')
                  }}
                  className="festive-btn inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-lg font-bold transition cursor-pointer"
                >
                  <PenLine className="h-5 w-5" aria-hidden="true" />
                  <span>{t.createOwnBtn}</span>
                </button>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_share_click', { placement: 'open' })}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-[15px] font-bold text-[#052e16] shadow-md transition hover:bg-[#22c35e]"
                  >
                    <MessageCircle className="h-5 w-5 fill-[#052e16]" aria-hidden="true" />
                    <span>{t.whatsappBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={downloading}
                    className="festive-btn-secondary inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-[15px] font-bold transition cursor-pointer disabled:opacity-60"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {downloaded ? t.downloadedToast : downloading ? t.downloadingBtn : t.downloadBtn}
                    </span>
                  </button>
                </div>

                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={triggerCelebration}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#6B4B4E] transition hover:text-[#C62828] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.replayBtn}</span>
                  </button>
                </div>
              </div>

              {/* Untouched Native Ad Slot */}
              <div className="flex w-full justify-center pt-1">
                <NativeAdSlot />
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter compact />
      <StickyBannerAd placement="open_bottom" />
    </div>
  )
}
