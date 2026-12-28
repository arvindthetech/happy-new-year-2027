import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/SiteFooter'
import { TopBar } from '../components/TopBar'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useLanguage } from '../hooks/useLanguage'

export function NotFoundPage() {
  const { t } = useLanguage()
  useDocumentMeta('Page Not Found', 'The page you requested could not be found.')

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      <TopBar />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-5 py-10 text-center">
        <div className="glass-panel w-full rounded-3xl px-6 py-10">
          <p className="font-display gold-foil-text text-6xl font-bold">404</p>
          <h1 className="mt-3 text-lg font-semibold text-white">This star wandered off</h1>
          <p className="mt-2 text-sm text-slate-300">
            Let&apos;s bring you back to the New Year 2027 greeting.
          </p>
          <Link
            to="/"
            className="gold-btn mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t.backHome}</span>
          </Link>
        </div>
      </main>
      <SiteFooter compact />
    </div>
  )
}
