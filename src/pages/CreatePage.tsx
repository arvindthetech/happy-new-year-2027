import { motion } from 'framer-motion'
import { Shuffle } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { GreetingCard } from '../components/GreetingCard'
import { SiteFooter } from '../components/SiteFooter'
import { StickyBannerAd } from '../components/StickyBannerAd'
import { TopBar } from '../components/TopBar'
import { CARD_STYLES, DEFAULT_CARD_STYLE } from '../config/cardStyles'
import { SITE_CONFIG } from '../config/site'
import { DEFAULT_WISH_ID, getWishById, getWishesByCategory, WISH_CATEGORIES } from '../data/wishes'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useLanguage } from '../hooks/useLanguage'
import type { CardStyleId, WishCategory } from '../types/app'
import { trackEvent } from '../utils/analytics'
import { festiveAudio } from '../utils/audio'
import { isFriendlySenderName, sanitizeSenderName } from '../utils/name'
import { buildRouteWithPayload } from '../utils/share'

export function CreatePage() {
  const { lang, t } = useLanguage()
  const navigate = useNavigate()

  const [yourName, setYourName] = useState('')
  const [receiverName, setReceiverName] = useState('')
  const [style, setStyle] = useState<CardStyleId>(DEFAULT_CARD_STYLE)
  const [category, setCategory] = useState<WishCategory>('traditional')
  const [wishId, setWishId] = useState<string>(DEFAULT_WISH_ID)
  const [messageText, setMessageText] = useState<string>(() => getWishById(DEFAULT_WISH_ID).text)
  const [error, setError] = useState('')

  useDocumentMeta(
    'नाम के साथ नया साल ग्रीटिंग कार्ड बनाएँ | नव वर्ष 2027',
    'अपना नाम, जिनके लिए शुभकामना, डिज़ाइन और हिंदी शुभकामना संदेश चुनकर नव वर्ष 2027 कार्ड बनाएँ।',
  )

  const handleCategoryChange = (nextCat: WishCategory) => {
    setCategory(nextCat)
    const list = getWishesByCategory(nextCat)
    if (list.length > 0) {
      setWishId(list[0].id)
      setMessageText(list[0].text)
    }
  }

  const handleShuffleWish = () => {
    const list = getWishesByCategory(category)
    if (list.length <= 1) return
    const currentIdx = list.findIndex((w) => w.id === wishId)
    const next = list[(currentIdx + 1) % list.length]
    setWishId(next.id)
    setMessageText(next.text)
    festiveAudio.playSparkle()
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const cleanedFrom = sanitizeSenderName(yourName)
    if (!cleanedFrom) {
      setError(t.nameRequiredError)
      document.getElementById('sender-name-input')?.focus()
      return
    }
    if (!isFriendlySenderName(cleanedFrom)) {
      setError(t.nameInvalidError)
      return
    }

    const cleanedTo = sanitizeSenderName(receiverName)
    const cleanedMsg = sanitizeSenderName(messageText, SITE_CONFIG.maxMessageLength)

    setError('')
    festiveAudio.playSparkle()
    trackEvent('name_submitted', { style, category })

    navigate(
      buildRouteWithPayload('/share', {
        from: cleanedFrom,
        to: cleanedTo && isFriendlySenderName(cleanedTo) ? cleanedTo : undefined,
        style,
        msgId: wishId,
        customMsg: cleanedMsg && isFriendlySenderName(cleanedMsg) ? cleanedMsg : undefined,
      }),
    )
  }

  const previewPayload = {
    from: sanitizeSenderName(yourName) || t.defaultSender,
    to: sanitizeSenderName(receiverName) || undefined,
    style,
    msgId: wishId,
    customMsg: messageText.trim() || undefined,
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col pb-28">
      <TopBar />

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center px-4 py-5 sm:py-7">
        <motion.div
          className="w-full text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold text-[#8E161A] sm:text-3xl leading-snug">
            {t.createPageTitle}
          </h1>
          <p className="mt-1.5 text-[15px] font-medium text-[#6B4B4E]">
            {t.createPageSubtitle}
          </p>
        </motion.div>

        {/* Simple, Spacious 40+-Friendly Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="festive-card mt-5 w-full rounded-2xl p-5 sm:p-6 space-y-5"
        >
          {/* 1. Your Name (Required) */}
          <div>
            <label
              htmlFor="sender-name-input"
              className="mb-1.5 block text-base font-bold text-[#6D131B]"
            >
              {t.yourNameLabel} <span className="text-[#C62828]">*</span>
            </label>
            <input
              id="sender-name-input"
              type="text"
              value={yourName}
              onChange={(e) => {
                setYourName(e.target.value)
                if (error) setError('')
              }}
              maxLength={SITE_CONFIG.maxNameLength}
              placeholder={t.yourNamePlaceholder}
              autoComplete="given-name"
              aria-invalid={Boolean(error)}
              className="w-full min-h-[52px] rounded-xl border-2 border-[#C62828]/30 bg-white px-4 py-3 text-[17px] font-medium text-[#2D1517] placeholder:text-[#9E8285] outline-none transition focus:border-[#C62828] focus:ring-2 focus:ring-[#FFD54F]/60"
            />
            {error && (
              <p id="name-input-error" role="alert" className="mt-1.5 text-sm font-semibold text-[#C62828]">
                {error}
              </p>
            )}
          </div>

          {/* 2. Receiver Name (Optional) */}
          <div>
            <label
              htmlFor="receiver-name-input"
              className="mb-1.5 block text-base font-bold text-[#6D131B]"
            >
              {t.receiverNameLabel}
            </label>
            <input
              id="receiver-name-input"
              type="text"
              value={receiverName}
              onChange={(e) => setReceiverName(e.target.value)}
              maxLength={SITE_CONFIG.maxNameLength}
              placeholder={t.receiverNamePlaceholder}
              className="w-full min-h-[52px] rounded-xl border-2 border-[#C62828]/22 bg-white px-4 py-3 text-[17px] font-medium text-[#2D1517] placeholder:text-[#9E8285] outline-none transition focus:border-[#C62828] focus:ring-2 focus:ring-[#FFD54F]/60"
            />
          </div>

          {/* 3. Choose Style */}
          <div>
            <p className="mb-2 text-base font-bold text-[#6D131B]">{t.chooseStyleLabel}</p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {CARD_STYLES.map((preset) => {
                const selected = preset.id === style
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setStyle(preset.id)}
                    aria-pressed={selected}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border-2 p-2.5 text-center transition cursor-pointer ${
                      selected
                        ? 'border-[#C62828] bg-[#FFF4D6] shadow-sm'
                        : 'border-[#E5D2B5] bg-white hover:border-[#FF9800]'
                    }`}
                  >
                    <span
                      className={`h-8 w-full rounded-lg bg-gradient-to-r ${preset.swatchClass} border border-black/10`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold leading-snug text-[#2D1517]">
                      {preset.label[lang]}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 4. Greeting Message Picker */}
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="wish-message-input" className="text-base font-bold text-[#6D131B]">
                {t.messageLabel}
              </label>
              <button
                type="button"
                onClick={handleShuffleWish}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0D1] px-3 py-1.5 text-xs font-bold text-[#8E161A] border border-[#FF9800]/50 transition hover:bg-[#FFE3AA] cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.shuffleWishBtn}</span>
              </button>
            </div>

            <div className="mb-2.5 flex flex-wrap gap-2">
              {WISH_CATEGORIES.map((cat) => {
                const active = cat.id === category
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`rounded-full px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'bg-[#C62828] text-white shadow-sm'
                        : 'bg-[#FFF5E2] text-[#6D131B] border border-[#E5C9A0] hover:border-[#C62828]'
                    }`}
                  >
                    {cat.label[lang]}
                  </button>
                )
              })}
            </div>

            <textarea
              id="wish-message-input"
              rows={4}
              maxLength={SITE_CONFIG.maxMessageLength}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="w-full rounded-xl border-2 border-[#C62828]/22 bg-white px-4 py-3 text-[16px] font-medium leading-[1.7] text-[#2D1517] outline-none transition focus:border-[#C62828] focus:ring-2 focus:ring-[#FFD54F]/60"
            />
            <p className="mt-1 text-xs text-[#6B4B4E]">{t.customMessageHint}</p>
          </div>

          <button
            id="generate-greeting-btn"
            type="submit"
            className="festive-btn inline-flex min-h-[58px] w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-lg font-bold tracking-wide transition cursor-pointer"
          >
            <span aria-hidden="true">✨</span>
            <span>{t.generateBtn}</span>
          </button>
        </form>

        {/* Live Card Preview */}
        <section className="mt-7 w-full flex flex-col items-center">
          <p className="mb-3 text-sm font-bold text-[#8E161A]">{t.livePreviewLabel}</p>
          <GreetingCard payload={previewPayload} compact />
        </section>
      </main>

      <SiteFooter compact />
      <StickyBannerAd placement="create_bottom" hideOnKeyboard />
    </div>
  )
}
