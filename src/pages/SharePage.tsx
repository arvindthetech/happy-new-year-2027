import confetti from 'canvas-confetti'
import { motion } from 'framer-motion'
import { Check, Copy, ExternalLink, MessageCircle, PencilLine, Share2, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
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
    sender ? `Share ${sender}'s 2027 Greeting` : 'Share Your 2027 Greeting',
    'Share your personalized Happy New Year 2027 greeting on WhatsApp.',
  )

  useEffect(() => {
    if (!sender) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (!reduced) {
      confetti({
        particleCount: 42,
        spread: 65,
        origin: { y: 0.55 },
        colors: ['#FFF3C9', '#F5C76B', '#25D366', '#FFFFFF'],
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
        title: `${sender} sent you a New Year 2027 surprise`,
        text: t.whatsappMessage(sender, shareUrl),
        url: shareUrl,
      })
      trackEvent('native_share_click')
    } catch {
      // User canceled share sheet
    }
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col pb-24">
      <TopBar />

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-5 py-6">
        <motion.div
          className="glass-panel w-full rounded-3xl px-6 py-8 text-center sm:px-8"
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <motion.div
            className="mx-auto mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3.5 py-1 text-xs font-semibold text-emerald-300"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.shareThankYou}</span>
          </motion.div>

          <h1 className="font-display gold-foil-text text-2xl font-bold tracking-wide sm:text-3xl">
            {t.shareTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-300">{t.shareSubtitle}</p>

          {/* Compact WhatsApp preview card */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/12 bg-[#0b1623] text-left shadow-lg">
            <img
              src="/og-preview.jpg"
              alt="New Year 2027 golden wax-sealed envelope preview"
              className="aspect-[1200/630] w-full object-cover"
              loading="eager"
            />
            <div className="px-3.5 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300/85">
                {t.whatsappPreviewHint}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                {lang === 'hi'
                  ? `${sender} ने आपके लिए 2027 का सरप्राइज़ भेजा है`
                  : `${sender} sent you a New Year 2027 surprise`}
              </p>
              <p className="mt-1 truncate text-xs text-slate-400">{shareUrl}</p>
            </div>
          </div>

          {/* Primary WhatsApp Share CTA */}
          <a
            id="whatsapp-share-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_share_click')}
            className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-base font-bold text-[#052e16] shadow-[0_14px_34px_rgba(37,211,102,0.34)] transition hover:bg-[#2ee071] active:scale-[0.98]"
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
              className="glass-pill inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#F5C76B]/50 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">{t.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#F5C76B]" aria-hidden="true" />
                  <span>{t.copyLinkBtn}</span>
                </>
              )}
            </button>

            {canNativeShare ? (
              <button
                id="native-share-btn"
                type="button"
                onClick={handleNativeShare}
                className="glass-pill inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#F5C76B]/50 cursor-pointer"
              >
                <Share2 className="h-4 w-4 text-[#F5C76B]" aria-hidden="true" />
                <span>{t.nativeShareBtn}</span>
              </button>
            ) : (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_share_again_click')}
                className="glass-pill inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#F5C76B]/50"
              >
                <Share2 className="h-4 w-4 text-[#F5C76B]" aria-hidden="true" />
                <span>{t.shareAgainBtn}</span>
              </a>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs font-medium text-slate-300">
            <Link
              to={buildRouteWithSender('/', sender)}
              className="inline-flex items-center gap-1.5 transition hover:text-[#F5C76B]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.previewGreetingBtn}</span>
            </Link>
            <Link
              to="/create"
              className="inline-flex items-center gap-1.5 transition hover:text-[#F5C76B]"
            >
              <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.editNameBtn}</span>
            </Link>
          </div>
        </motion.div>
      </main>

      <SiteFooter compact />
      <StickyBannerAd placement="share_bottom" />
    </div>
  )
}
