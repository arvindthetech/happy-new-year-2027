import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
import { FestiveDivider } from '../components/StationeryFlourish'
import { StickyBannerAd } from '../components/StickyBannerAd'
import { TopBar } from '../components/TopBar'
import { useLanguage } from '../hooks/useLanguage'

interface InfoPageShellProps {
  title: string
  children: ReactNode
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

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:py-10">
        <Link
          to="/"
          className="mb-4 inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-[#6D131B] transition hover:text-[#C62828]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.backHome}</span>
        </Link>

        <article className="festive-card rounded-2xl px-6 py-7 sm:px-9 sm:py-9">
          <h1 className="text-2xl font-bold text-[#8E161A] sm:text-3xl">{title}</h1>
          <FestiveDivider className="my-4 justify-start" />
          <div className="space-y-4 text-[16px] leading-[1.78] text-[#2D1517]">
            {children}
          </div>
        </article>

        {showBottomAd && <StickyBannerAd placement={adPlacement} variant="inline" />}
      </main>

      <SiteFooter />
    </div>
  )
}
