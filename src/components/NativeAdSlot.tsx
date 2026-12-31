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
      aria-label={t.adLabel}
      className="glass-panel w-full max-w-md rounded-2xl p-3.5 sm:p-4 text-center"
    >
      <p className="mb-2 text-[11px] font-semibold tracking-wide text-[#8A6D70]">
        {t.adLabel}
      </p>

      {hasLiveConfig ? (
        <div
          ref={hostRef}
          className="min-h-[100px] w-full overflow-x-hidden rounded-xl bg-[#FFFDF7] text-left text-[#2D1517]"
        />
      ) : (
        <div className="flex min-h-[120px] items-center justify-center rounded-xl border border-dashed border-[#C62828]/35 bg-[#FFF8EE] px-4 text-xs text-[#6B4B4E]">
          Native Ad Slot preview — set VITE_ADSTERRA_NATIVE_* to activate
        </div>
      )}
    </aside>
  )
}
