import { SITE_CONFIG } from '../config/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function AboutPage() {
  useDocumentMeta('About', `About ${SITE_CONFIG.brandName} — Happy New Year 2027 greetings.`)

  return (
    <InfoPageShell title={`About ${SITE_CONFIG.brandName}`} showBottomAd adPlacement="about_bottom">
      <p>
        {SITE_CONFIG.brandName} was built with one simple goal: to make sending a warm, magical
        Happy New Year 2027 greeting on WhatsApp effortless for everyone — kids, parents,
        grandparents, and friends across English and Hindi.
      </p>
      <p>
        No accounts, no passwords, no complicated uploads, and no clutter. Just enter your name,
        generate your personal link, and share joy in under 20 seconds.
      </p>
      <h2 className="pt-2 text-base font-semibold text-[#FFF3C9]">How It Works</h2>
      <p>
        Your name travels safely inside the share link URL (for example,{' '}
        <code className="whitespace-nowrap rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#F5C76B]">
          ?from=YourName
        </code>
        ). We do not require a database or store personal profiles.
      </p>
    </InfoPageShell>
  )
}
