import confetti from 'canvas-confetti'
import { motion } from 'framer-motion'
import { Check, CheckCircle2, Copy, Download, ExternalLink, MessageCircle, PencilLine } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { GreetingCard } from '../components/GreetingCard'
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
  buildRouteWithPayload,
  buildWhatsAppShareUrl,
  copyTextSafely,
  readCardPayloadFromSearch,
} from '../utils/share'

export function SharePage() {
  const { lang, t } = useLanguage()
  const [searchParams] = useSearchParams()
  const payload = readCardPayloadFromSearch(searchParams.toString())
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [downloaded, setDownloaded] = useState(false)

  useDocumentMeta(
    payload.from ? `${payload.from} का नव वर्ष 2027 कार्ड तैयार है` : 'नव वर्ष 2027 कार्ड साझा करें',
    'अपना नव वर्ष 2027 शुभकामना कार्ड डाउनलोड करें या एक क्लिक में WhatsApp पर भेजें।',
  )

  useEffect(() => {
    if (!payload.from) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (!reduced) {
      confetti({
        particleCount: 40,
        spread: 68,
        origin: { y: 0.55 },
        colors: ['#C62828', '#FF9800', '#FFD54F', '#FFF8E1'],
        disableForReducedMotion: true,
      })
    }
    trackEvent('share_page_view')
  }, [payload.from])

  if (!payload.from) {
    return <Navigate to="/create" replace />
  }

  const shareUrl = buildGreetingUrl(payload)
  const whatsappUrl = buildWhatsAppShareUrl(payload.from, shareUrl, lang)

  const handleCopy = async () => {
    const ok = await copyTextSafely(shareUrl)
    if (ok) {
      setCopied(true)
      festiveAudio.playSparkle()
      trackEvent('copy_link_click')
      window.setTimeout(() => setCopied(false), 2600)
    }
  }

  const handleDownload = async () => {
    setDownloading(true)
    const ok = await downloadGreetingCardPng(payload)
    setDownloading(false)
    if (ok) {
      setDownloaded(true)
      festiveAudio.playSparkle()
      trackEvent('download_card_click', { placement: 'share' })
      window.setTimeout(() => setDownloaded(false), 2600)
    }
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col pb-28">
      <TopBar />

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center px-4 py-5 sm:py-7 text-center">
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" aria-hidden="true" />
          <h1 className="mt-2 text-2xl font-bold text-[#8E161A] sm:text-3xl">
            {t.sharePageTitle}
          </h1>
          <p className="mt-1.5 text-[15px] font-medium text-[#6B4B4E]">
            {t.sharePageSubtitle}
          </p>
        </motion.div>

        {/* Final Live Greeting Card with Viral Watermark */}
        <motion.div
          className="mt-5 w-full flex justify-center"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <GreetingCard payload={payload} />
        </motion.div>

        {/* Primary 1-Tap Actions for 40+ WhatsApp Users */}
        <div className="mt-6 w-full max-w-md space-y-3">
          <a
            id="whatsapp-share-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_share_click', { placement: 'share' })}
            className="inline-flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-lg font-bold text-[#052e16] shadow-[0_10px_24px_rgba(37,211,102,0.32)] transition hover:bg-[#21c25d] active:translate-y-[1px]"
          >
            <MessageCircle className="h-6 w-6 fill-[#052e16]" aria-hidden="true" />
            <span>{t.whatsappBtn}</span>
          </a>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              id="download-card-btn"
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="festive-btn inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-[15px] font-bold transition cursor-pointer disabled:opacity-60"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              <span>
                {downloaded ? t.downloadedToast : downloading ? t.downloadingBtn : t.downloadBtn}
              </span>
            </button>

            <button
              id="copy-link-btn"
              type="button"
              onClick={handleCopy}
              className="festive-btn-secondary inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-[15px] font-bold transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                  <span className="text-emerald-800">{t.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{t.copyLinkBtn}</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3 text-sm font-semibold text-[#6D131B]">
            <Link
              to={buildRouteWithPayload('/open', payload)}
              className="inline-flex min-h-[36px] items-center gap-1.5 transition hover:text-[#C62828]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{t.previewCardBtn}</span>
            </Link>
            <Link
              to="/create"
              className="inline-flex min-h-[36px] items-center gap-1.5 transition hover:text-[#C62828]"
            >
              <PencilLine className="h-4 w-4" aria-hidden="true" />
              <span>{t.editCardBtn}</span>
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter compact />
      <StickyBannerAd placement="share_bottom" />
    </div>
  )
}
