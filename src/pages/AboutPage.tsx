import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function AboutPage() {
  useDocumentMeta('About — New Year 2027 Card', 'About this simple Happy New Year 2027 greeting card.')

  return (
    <InfoPageShell title="About this card" showBottomAd adPlacement="about_bottom">
      <p>
        This small website was made for one simple purpose: helping people send a warm, personal
        Happy New Year 2027 note on WhatsApp without logins, sign-ups, or cluttered forms.
      </p>
      <p>
        You write your name once, get a link, and pass it along to family and friends in English or
        Hindi.
      </p>
      <h2 className="pt-2 font-display text-xl font-semibold text-[#E3C485]">How it works</h2>
      <p>
        Your name travels directly inside the share link (for example,{' '}
        <code className="whitespace-nowrap rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#E3C485]">
          ?from=YourName
        </code>
        ). No account or database is needed.
      </p>
    </InfoPageShell>
  )
}
