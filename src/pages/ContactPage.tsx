import { Mail } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function ContactPage() {
  useDocumentMeta('संपर्क करें — नव वर्ष 2027', 'नव वर्ष 2027 शुभकामना कार्ड वेबसाइट से संपर्क करें।')

  return (
    <InfoPageShell title="संपर्क करें" showBottomAd adPlacement="contact_bottom">
      <p>
        यदि आपके फ़ोन पर कोई समस्या आ रही हो या आप अपना सुझाव देना चाहते हों, तो कृपया हमें ईमेल
        करें।
      </p>

      <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-[#C62828]/25 bg-[#FFF8EE] p-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C62828] text-white">
          <Mail className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#6B4B4E]">ईमेल</p>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="break-all text-base font-bold text-[#8E161A] hover:underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>
      </div>
    </InfoPageShell>
  )
}
