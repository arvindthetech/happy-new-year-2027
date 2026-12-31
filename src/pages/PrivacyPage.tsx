import { SITE_CONFIG } from '../config/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function PrivacyPage() {
  useDocumentMeta('गोपनीयता नीति — नव वर्ष 2027', 'नव वर्ष 2027 ग्रीटिंग कार्ड वेबसाइट की गोपनीयता नीति।')

  return (
    <InfoPageShell title="गोपनीयता नीति (Privacy Policy)">
      <p className="text-sm text-[#6B4B4E]">अंतिम अद्यतन: 31 दिसंबर 2026</p>
      <p>
        आप बिना किसी अकाउंट, लॉगिन, ईमेल या मोबाइल नंबर के नव वर्ष 2027 शुभकामना कार्ड बना और खोल
        सकते हैं।
      </p>
      <h2 className="pt-2 text-lg font-bold text-[#8E161A]">1. शेयर लिंक में नाम</h2>
      <p>
        आप जो नाम और संदेश लिखते हैं, वह केवल आपके बनाए गए लिंक (<code className="whitespace-nowrap rounded bg-[#FFF0D1] px-1.5 py-0.5 text-sm text-[#8E161A]">?from=...</code>)
        में रहता है। इसे किसी अकाउंट में सेव नहीं किया जाता और न ही किसी को बेचा जाता है।
      </p>
      <h2 className="pt-2 text-lg font-bold text-[#8E161A]">2. भाषा पसंद</h2>
      <p>
        आपकी चुनी हुई भाषा (हिंदी या English) केवल आपके ब्राउज़र में सहेजी जाती है ताकि वेबसाइट आपकी
        पसंदीदा भाषा में खुले।
      </p>
      <h2 className="pt-2 text-lg font-bold text-[#8E161A]">3. विज्ञापन और विश्लेषण</h2>
      <p>
        इस सेवा को मुफ्त रखने के लिए हम गोपनीयता के अनुकूल एनालिटिक्स और <strong>Adsterra</strong>{' '}
        के माध्यम से दिखाए जाने वाले डिस्प्ले/नेटिव विज्ञापनों का उपयोग करते हैं। विज्ञापन पार्टनर
        अपनी गोपनीयता नीति के अनुसार IP पता, ब्राउज़र जानकारी और कुकीज़ का उपयोग कर सकते हैं।
      </p>
      <h2 className="pt-2 text-lg font-bold text-[#8E161A]">4. संपर्क</h2>
      <p>
        गोपनीयता से जुड़े किसी भी प्रश्न के लिए लिखें:{' '}
        <a
          href={`mailto:${SITE_CONFIG.contactEmail}`}
          className="font-semibold text-[#C62828] underline underline-offset-4"
        >
          {SITE_CONFIG.contactEmail}
        </a>
      </p>
    </InfoPageShell>
  )
}
