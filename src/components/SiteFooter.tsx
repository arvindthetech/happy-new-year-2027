import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage()

  return (
    <footer
      className={`relative z-10 mx-auto w-full max-w-2xl px-4 text-center text-xs text-[#6B4B4E] ${
        compact ? 'py-5' : 'pt-8 pb-7'
      }`}
    >
      <p className="text-sm font-medium text-[#8E161A] sm:text-[15px] leading-relaxed">
        {t.footerBlessing}
      </p>
      <nav
        aria-label="Footer"
        className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#6B4B4E]"
      >
        <Link to="/about" className="transition hover:text-[#C62828]">
          {t.navAbout}
        </Link>
        <Link to="/privacy" className="transition hover:text-[#C62828]">
          {t.navPrivacy}
        </Link>
        <Link to="/terms" className="transition hover:text-[#C62828]">
          {t.navTerms}
        </Link>
        <Link to="/contact" className="transition hover:text-[#C62828]">
          {t.navContact}
        </Link>
      </nav>
    </footer>
  )
}
