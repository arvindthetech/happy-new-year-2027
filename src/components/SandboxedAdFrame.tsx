import { useMemo } from 'react'

interface SandboxedAdFrameProps {
  title: string
  width?: number | string
  height: number
  srcDoc: string
}

/**
 * Security boundary for third-party fast-approval ad scripts (e.g. Adsterra).
 * Uses referrerPolicy="origin" so Adsterra can verify our approved domain while
 * stripping query params (like ?from=SenderName) for visitor privacy.
 *
 * Intentionally OMITS:
 *  - allow-same-origin (keeps iframe isolated in a separate origin; prevents sandbox escape)
 *  - allow-top-navigation / allow-top-navigation-by-user-activation (blocks tab hijack redirects)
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
      width={typeof width === 'number' ? width : undefined}
      height={height}
      style={safeStyle}
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      referrerPolicy="origin"
      loading="eager"
      scrolling="no"
      className="block mx-auto overflow-hidden border-0 bg-transparent"
    />
  )
}
