import { Link } from 'react-router-dom'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage()

  return (
    <footer
      className={`relative z-10 w-full max-w-2xl mx-auto px-4 text-center text-xs text-slate-400 ${
        compact ? 'py-4' : 'pt-8 pb-6'
      }`}
    >
      <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <Link to="/about" className="transition hover:text-[#F5C76B]">
          {t.navAbout}
        </Link>
        <Link to="/privacy" className="transition hover:text-[#F5C76B]">
          {t.navPrivacy}
        </Link>
        <Link to="/terms" className="transition hover:text-[#F5C76B]">
          {t.navTerms}
        </Link>
        <Link to="/contact" className="transition hover:text-[#F5C76B]">
          {t.navContact}
        </Link>
      </nav>
      {!compact && (
        <p className="mt-3 text-[11px] text-slate-500">
          {SITE_CONFIG.brandName} · {t.footerTagline}
        </p>
      )}
    </footer>
  )
}
