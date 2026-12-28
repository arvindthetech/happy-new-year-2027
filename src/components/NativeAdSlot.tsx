import { useEffect, useRef } from 'react'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { trackEvent } from '../utils/analytics'

/**
 * Direct mount for Adsterra's Native Banner (exact official snippet format):
 *   <script async fetchpriority="high" data-cfasync="false" src="..."></script>
 *   <div id="container-..."></div>
 *
 * Uses direct DOM mount so Adsterra sees the approved site origin, cookies,
 * and container element cleanly instead of an opaque null-origin srcdoc iframe.
 */
export function NativeAdSlot() {
  const { t } = useLanguage()
  const hostRef = useRef<HTMLDivElement | null>(null)
  const { enabled, previewMode, nativeContainerId, nativeScriptUrl } = SITE_CONFIG.ads

  const hasLiveConfig = enabled && Boolean(nativeContainerId) && Boolean(nativeScriptUrl)
  const showPreview = !hasLiveConfig && previewMode

  useEffect(() => {
    if (!hasLiveConfig) return
    const host = hostRef.current
    if (!host) return

    host.innerHTML = ''

    const container = document.createElement('div')
    container.id = nativeContainerId
    host.appendChild(container)

    const script = document.createElement('script')
    script.async = true
    script.setAttribute('fetchpriority', 'high')
    script.setAttribute('data-cfasync', 'false')
    script.src = nativeScriptUrl
    host.appendChild(script)

    trackEvent('ad_slot_view', { placement: 'open_continue_native', mode: 'live_native' })

    return () => {
      host.innerHTML = ''
    }
  }, [hasLiveConfig, nativeContainerId, nativeScriptUrl])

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
        <div
          ref={hostRef}
          className="min-h-[100px] w-full overflow-x-hidden rounded-xl bg-white/[0.03] text-left text-slate-100"
        />
      ) : (
        <div className="flex min-h-[120px] items-center justify-center rounded-xl border border-dashed border-[#F5C76B]/35 bg-white/[0.02] px-4 text-xs text-slate-400">
          Native Ad Slot preview — set VITE_ADSTERRA_NATIVE_* to activate
        </div>
      )}
    </aside>
  )
}
