import { X, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'

/**
 * Compact, dismissible sticky bottom banner reserved ONLY for the /create screen.
 */
export function StickyBannerAd() {
  const { t } = useLanguage()
  const [dismissed, setDismissed] = useState(false)

  const showLiveAd =
    SITE_CONFIG.ads.enabled &&
    Boolean(SITE_CONFIG.ads.clientId) &&
    Boolean(SITE_CONFIG.ads.bannerSlotId)

  if (dismissed || (!showLiveAd && !SITE_CONFIG.ads.enableAffiliateFallback)) {
    return null
  }

  return (
    <aside
      aria-label={t.shareBannerNote}
      className="fixed bottom-0 inset-x-0 z-30 border-t border-white/10 bg-[#080d22]/92 backdrop-blur-md px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5C76B]/15 text-[#F5C76B]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              {t.shareBannerNote}
            </span>
            <p className="truncate text-xs font-medium text-slate-200">
              {showLiveAd ? t.adPlaceholderTitle : t.adPlaceholderDesc}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={t.dismissBanner}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}
