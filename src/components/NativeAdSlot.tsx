import { ExternalLink, Gift } from 'lucide-react'
import { useEffect } from 'react'
import { FEATURED_GIFT_IDEAS, SITE_CONFIG } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { trackEvent } from '../utils/analytics'

/**
 * Clean, family-friendly native ad slot shown ONLY after the celebration finishes.
 * - When VITE_ENABLE_ADS=true and a valid ad client + slot are configured, it renders
 *   the clean native AdSense/display container (never popunders/redirects).
 * - Otherwise it falls back cleanly to curated, optional New Year gift ideas.
 */
export function NativeAdSlot() {
  const { lang, t } = useLanguage()
  const showLiveAd =
    SITE_CONFIG.ads.enabled &&
    Boolean(SITE_CONFIG.ads.clientId) &&
    Boolean(SITE_CONFIG.ads.nativeSlotId)

  useEffect(() => {
    trackEvent('ad_slot_view', {
      placement: 'post_celebration_native',
      mode: showLiveAd ? 'live_ad' : 'affiliate_fallback',
    })
  }, [showLiveAd])

  if (!showLiveAd && !SITE_CONFIG.ads.enableAffiliateFallback) {
    return null
  }

  return (
    <aside
      aria-label={t.sponsoredLabel}
      className="glass-panel w-full max-w-md rounded-2xl p-4 sm:p-5 text-left"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          <Gift className="h-3.5 w-3.5 text-[#F5C76B]" aria-hidden="true" />
          {t.sponsoredLabel}
        </span>
      </div>

      {showLiveAd ? (
        <div
          id="native-ad-container"
          data-ad-client={SITE_CONFIG.ads.clientId}
          data-ad-slot={SITE_CONFIG.ads.nativeSlotId}
          className="min-h-[120px] flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-4 py-6 text-center text-xs text-slate-400"
        >
          {/* Plug approved native ad unit script in index.html when VITE_ENABLE_ADS=true */}
          <span>{t.adPlaceholderTitle}</span>
        </div>
      ) : (
        <div className="space-y-2.5">
          {FEATURED_GIFT_IDEAS.map((idea) => (
            <a
              key={idea.id}
              href={idea.href}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() => trackEvent('affiliate_click', { id: idea.id })}
              className="group flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-[#F5C76B]/40 hover:bg-white/[0.07]"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#F5C76B]">
                  {idea.tag[lang]}
                </span>
                <p className="mt-0.5 text-sm font-semibold text-slate-100 leading-snug">
                  {idea.title[lang]}
                </p>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  {idea.subtitle[lang]}
                </p>
              </div>
              <ExternalLink
                className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-[#F5C76B]"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      )}
    </aside>
  )
}
