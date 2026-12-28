import { useEffect, useMemo } from 'react'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { trackEvent } from '../utils/analytics'
import { SandboxedAdFrame } from './SandboxedAdFrame'

function buildNativeSrcDoc(containerId: string, scriptUrl: string): string {
  const safeId = JSON.stringify(containerId)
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
        background: transparent;
        color: #e2e8f0;
        font-family: system-ui, -apple-system, sans-serif;
        overflow: hidden;
      }
      img { max-width: 100%; border-radius: 8px; }
      a { color: #f5c76b; text-decoration: none; }
    </style>
  </head>
  <body>
    <div id=${safeId}></div>
    <script type="text/javascript" async="async" data-cfasync="false" src=${safeSrc}></script>
  </body>
</html>`
}

/**
 * Sandboxed Native Banner slot shown ONLY on the /open Continue screen.
 * No affiliate links. Collapses completely to null when ads are disabled and previewMode is off.
 */
export function NativeAdSlot() {
  const { t } = useLanguage()
  const { enabled, previewMode, nativeContainerId, nativeScriptUrl } = SITE_CONFIG.ads

  const hasLiveConfig = enabled && Boolean(nativeContainerId) && Boolean(nativeScriptUrl)
  const showPreview = !hasLiveConfig && previewMode

  const srcDoc = useMemo(() => {
    if (!hasLiveConfig) return ''
    return buildNativeSrcDoc(nativeContainerId, nativeScriptUrl)
  }, [hasLiveConfig, nativeContainerId, nativeScriptUrl])

  useEffect(() => {
    if (hasLiveConfig) {
      trackEvent('ad_slot_view', { placement: 'open_continue_native', mode: 'live_native' })
    }
  }, [hasLiveConfig])

  if (!hasLiveConfig && !showPreview) {
    return null
  }

  return (
    <aside
      aria-label={t.shareBannerNote}
      className="glass-panel w-full max-w-md rounded-2xl p-3.5 sm:p-4 text-center"
    >
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
        {t.shareBannerNote}
      </p>

      {hasLiveConfig ? (
        <div className="min-h-[120px] w-full overflow-hidden rounded-xl bg-white/[0.03]">
          <SandboxedAdFrame title={t.shareBannerNote} height={180} srcDoc={srcDoc} />
        </div>
      ) : (
        <div className="flex min-h-[120px] items-center justify-center rounded-xl border border-dashed border-[#F5C76B]/35 bg-white/[0.02] px-4 text-xs text-slate-400">
          Native Ad Slot (300×180 preview — set VITE_ADSTERRA_NATIVE_* to activate)
        </div>
      )}
    </aside>
  )
}
