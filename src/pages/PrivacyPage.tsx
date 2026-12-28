import { SITE_CONFIG } from '../config/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function PrivacyPage() {
  useDocumentMeta('Privacy Policy — New Year 2027 Card', 'Privacy Policy for this New Year 2027 greeting card.')

  return (
    <InfoPageShell title="Privacy Policy">
      <p className="text-xs text-[#9C968B]">Last updated: December 28, 2026</p>
      <p>
        You can open and send Happy New Year 2027 cards without creating an account, logging in, or
        entering an email address or phone number.
      </p>
      <h2 className="pt-2 font-display text-xl font-semibold text-[#E3C485]">
        1. Names inside share links
      </h2>
      <p>
        The name you type is placed directly inside the share URL query parameter (
        <code className="whitespace-nowrap text-[#E3C485]">?from=...</code>). It is not saved to a
        user account or sold to anyone.
      </p>
      <h2 className="pt-2 font-display text-xl font-semibold text-[#E3C485]">
        2. Saved language preference
      </h2>
      <p>
        Only your chosen reading language (<code className="text-[#E3C485]">EN</code> or{' '}
        <code className="text-[#E3C485]">हिंदी</code>) is stored in your browser so the card stays
        comfortable to read.
      </p>
      <h2 className="pt-2 font-display text-xl font-semibold text-[#E3C485]">
        3. Analytics &amp; Advertising
      </h2>
      <p>
        To keep this site free, we may use privacy-friendly aggregated analytics (such as
        Cloudflare Web Analytics or Google Analytics with IP anonymization) and family-friendly
        display or native advertisements served by Adsterra. Adsterra and its partners may receive
        IP address, browser/device information, and use cookies or similar technologies according to
        their own privacy policies.
      </p>
      <h2 className="pt-2 font-display text-xl font-semibold text-[#E3C485]">4. Contact</h2>
      <p>
        Questions about privacy? Write to{' '}
        <a
          href={`mailto:${SITE_CONFIG.contactEmail}`}
          className="text-[#E3C485] underline underline-offset-4 hover:text-[#F5EFE2]"
        >
          {SITE_CONFIG.contactEmail}
        </a>
        .
      </p>
    </InfoPageShell>
  )
}
