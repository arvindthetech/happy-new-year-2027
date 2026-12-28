import { useMemo } from 'react'

interface SandboxedAdFrameProps {
  title: string
  width?: number | string
  height: number
  srcDoc: string
}

/**
 * Security boundary for third-party fast-approval ad scripts (e.g. Adsterra).
 * Intentionally OMITS:
 *  - allow-same-origin (cannot read cookies, localStorage, or app DOM)
 *  - allow-top-navigation / allow-top-navigation-by-user-activation (cannot hijack/redirect main tab)
 *  - allow-downloads (blocks silent/forced APK or "phone virus" file downloads)
 *  - allow-modals / allow-pointer-lock (blocks fake system alert/virus popups)
 */
export function SandboxedAdFrame({
  title,
  width = '100%',
  height,
  srcDoc,
}: SandboxedAdFrameProps) {
  const safeStyle = useMemo(
    () => ({
      width: typeof width === 'number' ? `${width}px` : width,
      height: `${height}px`,
      maxWidth: '100%',
    }),
    [width, height],
  )

  return (
    <iframe
      title={title}
      srcDoc={srcDoc}
      style={safeStyle}
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      referrerPolicy="no-referrer"
      loading="lazy"
      scrolling="no"
      className="block mx-auto overflow-hidden border-0 bg-transparent"
    />
  )
}
