import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
import { BrassDivider, CornerOrnament } from '../components/StationeryFlourish'
import { TopBar } from '../components/TopBar'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useLanguage } from '../hooks/useLanguage'

export function NotFoundPage() {
  const { t } = useLanguage()
  useDocumentMeta('Page not found — New Year 2027', 'The page you requested could not be found.')

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <TopBar />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-5 py-10 text-center">
        <div className="stationery-card linen-weave relative w-full rounded-xl px-7 py-10">
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />
          <p className="editorial-heading text-6xl font-semibold text-[#E3C485]">404</p>
          <BrassDivider className="my-4" />
          <h1 className="font-display text-2xl font-semibold text-[#F5EFE2]">
            Page not found
          </h1>
          <p className="mt-2 text-sm text-[#C9C1B2]">
            The link you opened doesn&apos;t exist, or the card moved.
          </p>
          <Link
            to="/"
            className="brass-btn mt-6 inline-flex min-h-[46px] items-center justify-center rounded-md px-7 py-2.5 text-sm font-semibold"
          >
            {t.backHome}
          </Link>
        </div>
      </main>
      <SiteFooter compact />
    </div>
  )
}
