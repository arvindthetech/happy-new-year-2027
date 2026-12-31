import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { trackEvent } from '../utils/analytics'

interface StickyBannerAdProps {
  placement: string
  /** Sticky bottom bar for main app screens; inline footer placement for info pages */
  variant?: 'sticky' | 'inline'
  /** Hide sticky banner automatically when mobile soft keyboard is open (e.g. /create) */
  hideOnKeyboard?: boolean
}

/**
 * Adsterra 320x50 banner served from our real same-origin /ad-banner.html document
 * so synchronous document.write(), atOptions, Referer domain checks, and cookies
 * all work cleanly (opaque srcdoc sandboxes cause 0 impressions).
 *
 * Never shown on `/` (landing page), `/privacy`, `/terms`, or `404`.
 * Keeps the iframe mounted while hiding with CSS when the mobile keyboard opens.
 */
export function StickyBannerAd({
  placement,
  variant = 'sticky',
  hideOnKeyboard = false,
}: StickyBannerAdProps) {
  const { t } = useLanguage()
  const [dismissed, setDismissed] = useState(false)
  const [keyboardOpen, setKeyboardOpen] = useState(false)

  const { enabled, previewMode, bannerKey, bannerScriptUrl, bannerWidth, bannerHeight } =
    SITE_CONFIG.ads

  const hasLiveConfig = enabled && Boolean(bannerKey) && Boolean(bannerScriptUrl)
  const showPreview = !hasLiveConfig && previewMode

  // Auto-hide sticky banner on small phones when virtual keyboard pops up
  useEffect(() => {
    if (!hideOnKeyboard || variant !== 'sticky' || typeof window === 'undefined') return

    const vv = window.visualViewport
    const checkViewport = () => {
      if (vv) {
        const diff = window.innerHeight - vv.height
        setKeyboardOpen(diff > 150)
      }
    }

    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        setKeyboardOpen(true)
      }
    }
    const onFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement
        if (!active || (active.tagName !== 'INPUT' && active.tagName !== 'TEXTAREA')) {
          setKeyboardOpen(false)
        }
      }, 120)
    }

    vv?.addEventListener('resize', checkViewport)
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', onFocusOut)

    return () => {
      vv?.removeEventListener('resize', checkViewport)
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', onFocusOut)
    }
  }, [hideOnKeyboard, variant])

  useEffect(() => {
    if (hasLiveConfig && !dismissed) {
      trackEvent('ad_slot_view', { placement, mode: 'live_banner' })
    }
  }, [hasLiveConfig, dismissed, placement])

  if (dismissed || (!hasLiveConfig && !showPreview)) {
    return null
  }

  const wrapperClasses =
    variant === 'sticky'
      ? `fixed bottom-0 inset-x-0 z-30 border-t border-[#C62828]/20 bg-[#FFFDF7]/96 backdrop-blur-md px-2 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(109,19,27,0.08)] transition-opacity duration-200 ${
          keyboardOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`
      : 'relative z-10 mx-auto mt-6 w-full max-w-md rounded-2xl border border-[#C62828]/20 bg-white/90 p-3 text-center shadow-sm'

  return (
    <aside aria-label={t.adLabel} className={wrapperClasses}>
      <div className="mx-auto flex max-w-lg flex-col items-center">
        <div className="mb-1 flex w-full items-center justify-between px-1">
          <span className="text-[10px] font-semibold tracking-wide text-[#8A6D70]">
            {t.adLabel}
          </span>
          {variant === 'sticky' && (
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={t.dismissBanner}
              className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#6B4B4E] transition hover:bg-[#FFF0D1] hover:text-[#6D131B] cursor-pointer"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>

        {hasLiveConfig ? (
          <iframe
            title={t.adLabel}
            src="/ad-banner.html"
            width={bannerWidth}
            height={bannerHeight}
            style={{
              width: `${bannerWidth}px`,
              height: `${bannerHeight}px`,
              maxWidth: '100%',
            }}
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="origin"
            loading="eager"
            scrolling="no"
            className="block mx-auto overflow-hidden border-0 bg-transparent"
          />
        ) : (
          <div
            style={{ width: `${bannerWidth}px`, height: `${bannerHeight}px`, maxWidth: '100%' }}
            className="flex items-center justify-center rounded-lg border border-dashed border-[#F5C76B]/35 bg-white/[0.02] text-[10px] text-slate-400"
          >
            Banner Slot {bannerWidth}×{bannerHeight} ({placement})
          </div>
        )}
      </div>
    </aside>
  )
}
