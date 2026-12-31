import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function TermsPage() {
  useDocumentMeta('नियम एवं शर्तें — नव वर्ष 2027', 'नव वर्ष 2027 ग्रीटिंग कार्ड वेबसाइट के उपयोग की शर्तें।')

  return (
    <InfoPageShell title="नियम एवं शर्तें (Terms)">
      <p className="text-sm text-[#6B4B4E]">अंतिम अद्यतन: 31 दिसंबर 2026</p>
      <p>
        इस वेबसाइट का उपयोग केवल मित्रों और परिवार के साथ सम्मानजनक व शुभ नव वर्ष संदेश साझा करने
        के लिए किया जाना चाहिए।
      </p>
      <h2 className="pt-2 text-lg font-bold text-[#8E161A]">सही उपयोग</h2>
      <p>
        कृपया किसी भी कार्ड लिंक में आपत्तिजनक, भ्रामक या स्पैम सामग्री व बाहरी लिंक न जोड़ें।
      </p>
      <h2 className="pt-2 text-lg font-bold text-[#8E161A]">उपलब्धता</h2>
      <p>
        यह सेवा बिल्कुल मुफ्त प्रदान की जाती है। WhatsApp जैसी बाहरी सेवाएँ अपने स्वयं के नियमों के
        अधीन हैं।
      </p>
    </InfoPageShell>
  )
}
