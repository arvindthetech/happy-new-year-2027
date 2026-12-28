import { Mail } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function ContactPage() {
  useDocumentMeta('Contact — New Year 2027 Card', 'Get in touch regarding this New Year 2027 greeting card.')

  return (
    <InfoPageShell title="Contact" showBottomAd adPlacement="contact_bottom">
      <p>
        Spotted a display issue on your phone or want to share feedback? Feel free to send a note
        anytime.
      </p>

      <div className="mt-4 flex items-center gap-3.5 rounded-md border border-[#D9B878]/28 bg-[#0d131c]/70 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#D9B878]/35 text-[#E3C485]">
          <Mail className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#9C968B]">Email</p>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="break-all text-base font-medium text-[#F5EFE2] hover:text-[#E3C485] hover:underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>
      </div>
    </InfoPageShell>
  )
}
