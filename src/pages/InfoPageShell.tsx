import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
import { BrassDivider, CornerOrnament } from '../components/StationeryFlourish'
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
          className="mb-5 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#C9C1B2] transition hover:text-[#E3C485]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.backHome}</span>
        </Link>

        <article className="stationery-card linen-weave relative rounded-xl px-6 py-8 sm:px-10 sm:py-10">
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <h1 className="editorial-heading text-3xl font-semibold sm:text-4xl">{title}</h1>
          <BrassDivider className="my-5 justify-start" />
          <div className="space-y-4 text-[15px] leading-[1.7] text-[#DDD5C5] sm:text-base">
            {children}
          </div>
        </article>

        {showBottomAd && <StickyBannerAd placement={adPlacement} variant="inline" />}
      </main>

      <SiteFooter />
    </div>
  )
}
