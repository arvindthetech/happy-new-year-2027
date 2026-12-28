import { X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { trackEvent } from '../utils/analytics'
import { SandboxedAdFrame } from './SandboxedAdFrame'

interface StickyBannerAdProps {
  placement: string
  /** Sticky bottom bar for main app screens; inline footer placement for info pages */
  variant?: 'sticky' | 'inline'
  /** Hide sticky banner automatically when mobile soft keyboard is open (e.g. /create) */
  hideOnKeyboard?: boolean
}

function buildBannerSrcDoc(key: string, scriptUrl: string, width: number, height: number): string {
  const safeKey = JSON.stringify(key)
  const safeSrc = JSON.stringify(scriptUrl)
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="referrer" content="origin" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <script type="text/javascript">
      window.atOptions = {
        'key': ${safeKey},
        'format': 'iframe',
        'height': ${height},
        'width': ${width},
        'params': {}
      };
    </script>
    <script type="text/javascript" src=${safeSrc}></script>
  </body>
</html>`
}

/**
 * Sandboxed 320x50 bottom banner ad slot.
 * Never shown on `/` (landing page), `/privacy`, `/terms`, or `404`.
 * Collapses cleanly to null when VITE_ENABLE_ADS=false and previewMode is off.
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

  const srcDoc = useMemo(() => {
    if (!hasLiveConfig) return ''
    return buildBannerSrcDoc(bannerKey, bannerScriptUrl, bannerWidth, bannerHeight)
  }, [hasLiveConfig, bannerKey, bannerScriptUrl, bannerWidth, bannerHeight])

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

  if (dismissed || keyboardOpen || (!hasLiveConfig && !showPreview)) {
    return null
  }

  const wrapperClasses =
    variant === 'sticky'
      ? 'fixed bottom-0 inset-x-0 z-30 border-t border-white/10 bg-[#060b1d]/94 backdrop-blur-md px-2 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))]'
      : 'relative z-10 mx-auto mt-6 w-full max-w-md rounded-2xl border border-white/10 bg-[#060b1d]/72 p-3 text-center'

  return (
    <aside aria-label={t.shareBannerNote} className={wrapperClasses}>
      <div className="mx-auto flex max-w-lg flex-col items-center">
        <div className="mb-1 flex w-full items-center justify-between px-1">
          <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            {t.shareBannerNote}
          </span>
          {variant === 'sticky' && (
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={t.dismissBanner}
              className="inline-flex h-5 w-5 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>

        {hasLiveConfig ? (
          <SandboxedAdFrame
            title={t.shareBannerNote}
            width={bannerWidth}
            height={bannerHeight}
            srcDoc={srcDoc}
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
