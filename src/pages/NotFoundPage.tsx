import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
import { FestiveDivider } from '../components/StationeryFlourish'
import { TopBar } from '../components/TopBar'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useLanguage } from '../hooks/useLanguage'

export function NotFoundPage() {
  const { t } = useLanguage()
  useDocumentMeta('पेज नहीं मिला — नव वर्ष 2027', 'यह पेज उपलब्ध नहीं है।')

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <TopBar />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-5 py-10 text-center">
        <div className="festive-card w-full rounded-2xl px-7 py-10">
          <p className="text-6xl font-bold text-[#C62828]">404</p>
          <FestiveDivider className="my-4" />
          <h1 className="text-xl font-bold text-[#6D131B]">यह पेज उपलब्ध नहीं है</h1>
          <p className="mt-2 text-base text-[#6B4B4E]">
            आइए आपको मुख्य नव वर्ष 2027 शुभकामना पेज पर वापस ले चलें।
          </p>
          <Link
            to="/"
            className="festive-btn mt-6 inline-flex min-h-[50px] items-center justify-center rounded-full px-7 py-3 text-base font-bold"
          >
            {t.backHome}
          </Link>
        </div>
      </main>
      <SiteFooter compact />
    </div>
  )
}
