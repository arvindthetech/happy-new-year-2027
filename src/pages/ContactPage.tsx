import { Mail } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function ContactPage() {
  useDocumentMeta('Contact', `Contact ${SITE_CONFIG.brandName}.`)

  return (
    <InfoPageShell title="Contact Us" showBottomAd adPlacement="contact_bottom">
      <p>
        Have feedback, spotted a display issue on your phone, or want to collaborate on future
        festive greetings? We&apos;d love to hear from you.
      </p>

      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#F5C76B]/25 bg-white/[0.04] p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5C76B]/15 text-[#F5C76B]">
          <Mail className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wider text-slate-400">Email</p>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="break-all text-sm font-semibold text-[#FFF3C9] hover:underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>
      </div>

      <p className="text-xs text-slate-400">
        Note: Configure <code className="text-[#F5C76B]">VITE_CONTACT_EMAIL</code> in your
        deployment environment variables to display your custom domain inbox here.
      </p>
    </InfoPageShell>
  )
}
