import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function TermsPage() {
  useDocumentMeta('Terms of Use — New Year 2027 Card', 'Terms of Use for this New Year 2027 greeting card.')

  return (
    <InfoPageShell title="Terms of Use">
      <p className="text-xs text-[#9C968B]">Last updated: December 28, 2026</p>
      <p>
        By using this site, you agree to share only friendly, respectful New Year greetings with
        friends and family.
      </p>
      <h2 className="pt-2 font-display text-xl font-semibold text-[#E3C485]">Acceptable use</h2>
      <p>
        Please do not enter offensive, misleading, or harmful text, external links, or spam into
        personalized card URLs.
      </p>
      <h2 className="pt-2 font-display text-xl font-semibold text-[#E3C485]">Availability</h2>
      <p>
        This site is provided free of charge on an &ldquo;as is&rdquo; basis. External links (such
        as WhatsApp) are governed by the terms of their own services.
      </p>
    </InfoPageShell>
  )
}
