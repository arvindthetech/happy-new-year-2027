import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
import { StickyBannerAd } from '../components/StickyBannerAd'
import { TopBar } from '../components/TopBar'
import { useLanguage } from '../hooks/useLanguage'

interface InfoPageShellProps {
  title: string
  children: ReactNode
  /** Inline non-sticky ad slot (enabled on /about & /contact only; off on legal/404) */
  showBottomAd?: boolean
  adPlacement?: string
}

export function InfoPageShell({
  title,
  children,
  showBottomAd = false,
  adPlacement = 'info_bottom',
}: InfoPageShellProps) {
  const { t } = useLanguage()

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <TopBar />

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-6 sm:py-10">
        <Link
          to="/"
          className="mb-5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition hover:text-[#F5C76B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.backHome}</span>
        </Link>

        <article className="glass-panel rounded-3xl px-6 py-8 sm:px-9 sm:py-10">
          <h1 className="font-display gold-foil-text text-2xl font-bold tracking-wide sm:text-3xl">
            {title}
          </h1>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {children}
          </div>
        </article>

        {showBottomAd && <StickyBannerAd placement={adPlacement} variant="inline" />}
      </main>

      <SiteFooter />
    </div>
  )
}
