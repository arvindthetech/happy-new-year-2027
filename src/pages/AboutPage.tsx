import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { InfoPageShell } from './InfoPageShell'

export function AboutPage() {
  useDocumentMeta('हमारे बारे में — नव वर्ष 2027', 'नाम के साथ हिंदी नव वर्ष 2027 ग्रीटिंग कार्ड बनाने की सरल जानकारी।')

  return (
    <InfoPageShell title="हमारे बारे में" showBottomAd adPlacement="about_bottom">
      <p>
        यह वेबसाइट एक सरल और पवित्र उद्देश्य से बनाई गई है — ताकि हर उम्र के लोग (बच्चे, माता-पिता
        और बुज़ुर्ग) बिना किसी लॉगिन या कठिन फॉर्म के अपने नाम के साथ सुंदर{' '}
        <strong>नव वर्ष 2027</strong> शुभकामना कार्ड बना सकें और WhatsApp पर अपने परिवार व दोस्तों
        को भेज सकें।
      </p>
      <h2 className="pt-2 text-lg font-bold text-[#8E161A]">यह कैसे काम करता है?</h2>
      <p>
        आप केवल अपना नाम लिखते हैं, डिज़ाइन और हिंदी शुभकामना संदेश चुनते हैं, और तुरंत एक व्यक्तिगत
        लिंक व डाउनलोड करने योग्य HD कार्ड बन जाता है। किसी अकाउंट या डेटाबेस की आवश्यकता नहीं है।
      </p>
    </InfoPageShell>
  )
}
