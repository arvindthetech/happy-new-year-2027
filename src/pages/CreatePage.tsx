import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
import { BrassDivider, CornerOrnament } from '../components/StationeryFlourish'
import { StickyBannerAd } from '../components/StickyBannerAd'
import { TopBar } from '../components/TopBar'
import { SITE_CONFIG } from '../config/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useLanguage } from '../hooks/useLanguage'
import { trackEvent } from '../utils/analytics'
import { festiveAudio } from '../utils/audio'
import { isFriendlySenderName, sanitizeSenderName } from '../utils/name'
import { buildGreetingUrl, buildRouteWithSender } from '../utils/share'

export function CreatePage() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [rawName, setRawName] = useState('')
  const [error, setError] = useState('')

  useDocumentMeta(
    'Write your name — New Year 2027 Card',
    'Sign your name to create a personal Happy New Year 2027 card link for WhatsApp.',
  )

  const cleanedPreview = sanitizeSenderName(rawName)
  const previewUrl = buildGreetingUrl(cleanedPreview || 'YourName')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const cleaned = sanitizeSenderName(rawName)

    if (!cleaned) {
      setError(t.nameRequiredError)
      return
    }
    if (!isFriendlySenderName(cleaned)) {
      setError(t.nameInvalidError)
      return
    }

    setError('')
    festiveAudio.playSparkle()
    trackEvent('name_submitted', { length: cleaned.length })
    navigate(buildRouteWithSender('/share', cleaned))
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col pb-28">
      <TopBar />

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 py-6">
        <motion.div
          className="stationery-card linen-weave relative w-full rounded-xl px-6 py-8 text-center sm:px-9 sm:py-10"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <h1 className="editorial-heading text-3xl font-semibold sm:text-4xl">
            {t.nowYourTurnTitle}
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#C9C1B2] sm:text-base">
            {t.nowYourTurnSubtitle}
          </p>

          <BrassDivider className="my-6" />

          {/* Live handwritten signature preview on card */}
          <div className="mb-6 rounded-md border border-[#D9B878]/20 bg-[#0d131c]/70 px-4 py-4 text-center">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#9C968B]">
              {t.signaturePreviewLabel}
            </p>
            <p className="mt-2 font-display text-sm italic text-[#C9C1B2]">
              {t.cardClosing}
            </p>
            <p className="font-handwritten mt-0.5 text-4xl font-semibold text-[#E8CE96] truncate">
              — {cleanedPreview || t.defaultSender}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5 text-left">
            <div>
              <label
                htmlFor="sender-name-input"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#D9B878]"
              >
                {t.inputLabel}
              </label>
              <input
                id="sender-name-input"
                type="text"
                value={rawName}
                onChange={(e) => {
                  setRawName(e.target.value)
                  if (error) setError('')
                }}
                maxLength={SITE_CONFIG.maxNameLength}
                placeholder={t.inputPlaceholder}
                autoComplete="given-name"
                enterKeyHint="go"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'name-input-error' : 'link-preview'}
                className="w-full rounded-none border-0 border-b border-[#D9B878]/45 bg-transparent px-1 py-3 text-lg font-medium text-[#F5EFE2] placeholder:text-[#7F7A70] outline-none transition focus:border-[#E8CE96]"
              />
              {error ? (
                <p id="name-input-error" role="alert" className="mt-2 text-sm text-rose-300">
                  {error}
                </p>
              ) : (
                <p id="link-preview" className="mt-2.5 truncate text-xs text-[#9C968B]">
                  {t.linkPreviewLabel}:{' '}
                  <span className="text-[#D9B878]">{previewUrl}</span>
                </p>
              )}
            </div>

            <button
              id="generate-greeting-btn"
              type="submit"
              className="brass-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold tracking-wide transition cursor-pointer"
            >
              <span>{t.generateBtn}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </motion.div>
      </main>

      <SiteFooter compact />
      {/* Untouched working bottom banner ad */}
      <StickyBannerAd placement="create_bottom" hideOnKeyboard />
    </div>
  )
}
