import confetti from 'canvas-confetti'
import { motion } from 'framer-motion'
import { Check, CheckCheck, Copy, ExternalLink, MessageCircle, PencilLine, Share2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
import { BrassDivider, CornerOrnament } from '../components/StationeryFlourish'
import { StickyBannerAd } from '../components/StickyBannerAd'
import { TopBar } from '../components/TopBar'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useLanguage } from '../hooks/useLanguage'
import { trackEvent } from '../utils/analytics'
import { festiveAudio } from '../utils/audio'
import {
  buildGreetingUrl,
  buildRouteWithSender,
  buildWhatsAppShareUrl,
  copyTextSafely,
  readSenderFromSearch,
} from '../utils/share'

export function SharePage() {
  const { lang, t } = useLanguage()
  const [searchParams] = useSearchParams()
  const sender = readSenderFromSearch(searchParams.toString())
  const [copied, setCopied] = useState(false)

  useDocumentMeta(
    sender ? `Share ${sender}'s 2027 Card` : 'Share Your 2027 Card',
    'Share your personal Happy New Year 2027 card on WhatsApp.',
  )

  useEffect(() => {
    if (!sender) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (!reduced) {
      confetti({
        particleCount: 34,
        spread: 60,
        origin: { y: 0.56 },
        colors: ['#F5EFE2', '#E3C485', '#D9B878'],
        disableForReducedMotion: true,
      })
    }
    trackEvent('share_page_view')
  }, [sender])

  if (!sender) {
    return <Navigate to="/create" replace />
  }

  const shareUrl = buildGreetingUrl(sender)
  const whatsappUrl = buildWhatsAppShareUrl(sender, shareUrl, lang)
  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  const handleCopy = async () => {
    const ok = await copyTextSafely(shareUrl)
    if (ok) {
      setCopied(true)
      festiveAudio.playSparkle()
      trackEvent('copy_link_click')
      window.setTimeout(() => setCopied(false), 2400)
    }
  }

  const handleNativeShare = async () => {
    if (!canNativeShare) return
    try {
      await navigator.share({
        title: `${sender} sent you a New Year 2027 card`,
        text: t.whatsappMessage(sender, shareUrl),
        url: shareUrl,
      })
      trackEvent('native_share_click')
    } catch {
      // User canceled share sheet
    }
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col pb-28">
      <TopBar />

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 py-6">
        <motion.div
          className="stationery-card linen-weave relative w-full rounded-xl px-5 py-8 text-center sm:px-8 sm:py-9"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42 }}
        >
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D9B878]">
            {t.shareThankYou}
          </p>
          <h1 className="editorial-heading mt-2 text-3xl font-semibold sm:text-4xl">
            {t.shareTitle}
          </h1>
          <p className="mt-2 text-[15px] text-[#C9C1B2]">{t.shareSubtitle}</p>

          <BrassDivider className="my-5" />

          {/* Realistic WhatsApp chat bubble preview */}
          <div className="rounded-lg border border-white/10 bg-[#0b141a] p-3 text-left">
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#8696a0]">
              {t.whatsappPreviewHint}
            </p>
            <div className="ml-auto max-w-[92%] rounded-lg rounded-tr-none bg-[#005c4b] p-1.5 shadow-sm">
              <div className="overflow-hidden rounded-md bg-[#025144]">
                <img
                  src="/og-preview.jpg"
                  alt="Envelope sealed with a golden heart wax seal"
                  className="aspect-[1200/630] w-full object-cover"
                  loading="eager"
                />
                <div className="px-2.5 py-2">
                  <p className="text-xs font-semibold leading-snug text-[#e9edef]">
                    {lang === 'hi'
                      ? `${sender} ने आपके लिए नए साल 2027 का कार्ड भेजा है`
                      : `${sender} sent you a New Year 2027 card`}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#a7c4be]">{shareUrl}</p>
                </div>
              </div>
              <p className="mt-1.5 px-1 text-[13px] leading-snug text-[#e9edef]">
                {t.whatsappBubbleCaption(sender)}
              </p>
              <div className="mt-0.5 flex items-center justify-end gap-1 px-1 text-[10px] text-[#a7c4be]">
                <span>12:00 AM</span>
                <CheckCheck className="h-3.5 w-3.5 text-[#53bdeb]" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Primary WhatsApp CTA */}
          <a
            id="whatsapp-share-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_share_click')}
            className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-6 py-3.5 text-base font-bold text-[#052e16] shadow-[0_8px_22px_rgba(0,0,0,0.38)] transition hover:bg-[#2ee071] active:translate-y-[1px]"
          >
            <MessageCircle className="h-5 w-5 fill-[#052e16]" aria-hidden="true" />
            <span>{t.whatsappBtn}</span>
          </a>

          {/* Secondary Actions */}
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              id="copy-link-btn"
              type="button"
              onClick={handleCopy}
              className="quiet-control inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium text-[#F5EFE2] transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">{t.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#D9B878]" aria-hidden="true" />
                  <span>{t.copyLinkBtn}</span>
                </>
              )}
            </button>

            {canNativeShare ? (
              <button
                id="native-share-btn"
                type="button"
                onClick={handleNativeShare}
                className="quiet-control inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium text-[#F5EFE2] transition cursor-pointer"
              >
                <Share2 className="h-4 w-4 text-[#D9B878]" aria-hidden="true" />
                <span>{t.nativeShareBtn}</span>
              </button>
            ) : (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_share_again_click')}
                className="quiet-control inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium text-[#F5EFE2] transition"
              >
                <Share2 className="h-4 w-4 text-[#D9B878]" aria-hidden="true" />
                <span>{t.shareAgainBtn}</span>
              </a>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#D9B878]/18 pt-5 text-xs font-medium text-[#C9C1B2]">
            <Link
              to={buildRouteWithSender('/', sender)}
              className="inline-flex min-h-[32px] items-center gap-1.5 transition hover:text-[#E3C485]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.previewGreetingBtn}</span>
            </Link>
            <Link
              to="/create"
              className="inline-flex min-h-[32px] items-center gap-1.5 transition hover:text-[#E3C485]"
            >
              <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.editNameBtn}</span>
            </Link>
          </div>
        </motion.div>
      </main>

      <SiteFooter compact />
      {/* Untouched working bottom banner ad */}
      <StickyBannerAd placement="share_bottom" />
    </div>
  )
}
