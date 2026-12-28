import { SITE_CONFIG } from '../config/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function TermsPage() {
  useDocumentMeta('Terms of Use', `Terms of Use for ${SITE_CONFIG.brandName}.`)

  return (
    <InfoPageShell title="Terms of Use">
      <p className="text-xs text-slate-400">Last updated: December 28, 2026</p>
      <p>
        By using {SITE_CONFIG.brandName}, you agree to use this website respectfully and solely for
        sharing friendly, celebratory greetings.
      </p>
      <h2 className="pt-2 text-base font-semibold text-[#FFF3C9]">Acceptable Use</h2>
      <p>
        You agree not to enter offensive, abusive, misleading, or harmful text, external URLs, or
        spam content into personalized greeting links.
      </p>
      <h2 className="pt-2 text-base font-semibold text-[#FFF3C9]">Availability</h2>
      <p>
        {SITE_CONFIG.brandName} is provided free of charge on an &ldquo;as is&rdquo; basis without
        warranties of uninterrupted availability. External links (such as WhatsApp or optional gift
        suggestions) are governed by the terms of their respective services.
      </p>
    </InfoPageShell>
  )
}
