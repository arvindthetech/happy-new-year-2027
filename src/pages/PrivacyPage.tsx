import { SITE_CONFIG } from '../config/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function PrivacyPage() {
  useDocumentMeta('Privacy Policy', `Privacy Policy for ${SITE_CONFIG.brandName}.`)

  return (
    <InfoPageShell title="Privacy Policy">
      <p className="text-xs text-slate-400">Last updated: December 28, 2026</p>
      <p>
        {SITE_CONFIG.brandName} respects your privacy. You can create and open Happy New Year 2027
        greetings without signing up, logging in, or submitting an email address or phone number.
      </p>
      <h2 className="pt-2 text-base font-semibold text-[#FFF3C9]">1. Information in Share Links</h2>
      <p>
        When you create a greeting, the name you type is placed directly inside your browser-generated
        share URL query parameter (<code className="text-[#F5C76B]">?from=...</code>). It is not
        saved to a user account or sold to third parties.
      </p>
      <h2 className="pt-2 text-base font-semibold text-[#FFF3C9]">2. Local Preferences</h2>
      <p>
        We store only your chosen display language (<code className="text-[#F5C76B]">EN</code> or{' '}
        <code className="text-[#F5C76B]">हिंदी</code>) in your browser&apos;s local storage so the
        site stays in the language you prefer.
      </p>
      <h2 className="pt-2 text-base font-semibold text-[#FFF3C9]">3. Analytics & Advertising</h2>
      <p>
        To keep {SITE_CONFIG.brandName} free and fast, we may use privacy-friendly aggregated
        analytics (such as Cloudflare Web Analytics or Google Analytics with IP anonymization) and
        family-friendly display or native advertisements served by Adsterra. Adsterra and its
        partners may receive IP address, browser/device information, and use cookies or similar
        technologies according to their own privacy policies.
      </p>
      <h2 className="pt-2 text-base font-semibold text-[#FFF3C9]">4. Contact</h2>
      <p>
        Questions about privacy? Reach us at{' '}
        <a
          href={`mailto:${SITE_CONFIG.contactEmail}`}
          className="text-[#F5C76B] underline underline-offset-4 hover:text-[#FFF3C9]"
        >
          {SITE_CONFIG.contactEmail}
        </a>
        .
      </p>
    </InfoPageShell>
  )
}
