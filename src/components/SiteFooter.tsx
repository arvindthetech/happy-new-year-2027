import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage()

  return (
    <footer
      className={`relative z-10 mx-auto w-full max-w-2xl px-4 text-center text-xs text-[#A8A295] ${
        compact ? 'py-5' : 'pt-8 pb-7'
      }`}
    >
      <p className="font-display text-sm italic tracking-wide text-[#D9B878]/85 sm:text-base">
        {t.footerQuote}
      </p>
      <nav
        aria-label="Footer"
        className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#9C968B]"
      >
        <Link to="/about" className="transition hover:text-[#F5EFE2]">
          {t.navAbout}
        </Link>
        <Link to="/privacy" className="transition hover:text-[#F5EFE2]">
          {t.navPrivacy}
        </Link>
        <Link to="/terms" className="transition hover:text-[#F5EFE2]">
          {t.navTerms}
        </Link>
        <Link to="/contact" className="transition hover:text-[#F5EFE2]">
          {t.navContact}
        </Link>
      </nav>
    </footer>
  )
}
