import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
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
    'Create Your New Year 2027 Greeting',
    'Enter your name to generate a personalized Happy New Year 2027 WhatsApp link in seconds.',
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
    <div className="relative z-10 flex min-h-dvh flex-col pb-24">
      <TopBar />

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-5 py-6">
        <motion.div
          className="glass-panel w-full rounded-3xl px-6 py-8 text-center sm:px-8 sm:py-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#F5C76B]/35 bg-[#F5C76B]/12">
            <Sparkles className="h-5 w-5 text-[#F5C76B]" aria-hidden="true" />
          </div>

          <h1 className="font-display gold-foil-text text-2xl font-bold tracking-wide sm:text-3xl">
            {t.nowYourTurnTitle}
          </h1>
          <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
            {t.nowYourTurnSubtitle}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4 text-left">
            <div>
              <label
                htmlFor="sender-name-input"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF3C9]/85"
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
                className="w-full rounded-2xl border border-white/18 bg-[#070d22]/80 px-4 py-3.5 text-base font-medium text-white placeholder:text-slate-500 outline-none transition focus:border-[#F5C76B] focus:ring-2 focus:ring-[#F5C76B]/25"
              />
              {error ? (
                <p id="name-input-error" role="alert" className="mt-2 text-xs font-medium text-rose-300">
                  {error}
                </p>
              ) : (
                <p id="link-preview" className="mt-2.5 truncate text-[11px] text-slate-400">
                  {t.linkPreviewLabel}:{' '}
                  <span className="font-medium text-[#F5C76B]/90">{previewUrl}</span>
                </p>
              )}
            </div>

            <button
              id="generate-greeting-btn"
              type="submit"
              className="gold-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold tracking-wide transition cursor-pointer"
            >
              <span>{t.generateBtn}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </motion.div>
      </main>

      <SiteFooter compact />
      <StickyBannerAd placement="create_bottom" hideOnKeyboard />
    </div>
  )
}
