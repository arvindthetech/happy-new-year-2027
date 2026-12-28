import type { Language } from '../types/app'

export interface Translations {
  dateStamp: string
  footerQuote: string
  countdownLabel: string
  newYearHere: string
  days: string
  hours: string
  mins: string
  secs: string
  soundOn: string
  soundOff: string
  heroTitle: string
  heroYear: string
  heroSubtitleGeneric: string
  heroSubtitlePersonalized: (name: string) => string
  tapToOpen: string
  noAdsPromise: string
  envelopeHint: string
  cardEyebrow: string
  cardHeading: string
  letterParagraphs: string[]
  cardClosing: string
  cardFromLabel: string
  defaultSender: string
  celebrateBtn: string
  celebrationNote: string
  replayBtn: string
  nowYourTurnTitle: string
  nowYourTurnSubtitle: string
  createBtn: string
  inputLabel: string
  inputPlaceholder: string
  signaturePreviewLabel: string
  generateBtn: string
  nameRequiredError: string
  nameInvalidError: string
  linkPreviewLabel: string
  shareBannerNote: string
  shareThankYou: string
  shareTitle: string
  shareSubtitle: string
  whatsappBtn: string
  copyLinkBtn: string
  copiedBtn: string
  nativeShareBtn: string
  shareAgainBtn: string
  previewGreetingBtn: string
  editNameBtn: string
  whatsappPreviewHint: string
  whatsappBubbleCaption: (sender: string) => string
  whatsappMessage: (sender: string, url: string) => string
  navAbout: string
  navPrivacy: string
  navTerms: string
  navContact: string
  backHome: string
  dismissBanner: string
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    dateStamp: '01 · 01 · 2027',
    footerQuote: '“Here’s to simpler days and warmer company.”',
    countdownLabel: 'Until 2027',
    newYearHere: 'Welcome, 2027',
    days: 'd',
    hours: 'h',
    mins: 'm',
    secs: 's',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    heroTitle: 'Happy New Year',
    heroYear: '2027',
    heroSubtitleGeneric: 'Someone sent you a quiet New Year card.',
    heroSubtitlePersonalized: (name: string) => `${name} sent you a New Year card.`,
    tapToOpen: 'Tap the wax seal to open',
    noAdsPromise: 'No sign-up needed · takes 10 seconds',
    envelopeHint: 'Opening your note…',
    cardEyebrow: 'January 1, 2027',
    cardHeading: 'Happy New Year',
    letterParagraphs: [
      'Wishing you quiet mornings, honest laughter, and good health for the people you love most.',
      'May the coming year bring small unexpected reasons to smile — and the peace to actually enjoy them.',
      'Whatever 2027 holds, I hope it treats you gently.',
    ],
    cardClosing: 'Warmly,',
    cardFromLabel: 'From',
    defaultSender: 'A dear friend',
    celebrateBtn: 'Send your own card',
    celebrationNote: 'Wishing you a steady, joyful 2027.',
    replayBtn: 'Replay confetti',
    nowYourTurnTitle: 'Pass it along',
    nowYourTurnSubtitle: 'Write your name below to sign your own New Year card.',
    createBtn: 'Write my name',
    inputLabel: 'Your name',
    inputPlaceholder: 'Type your name (English or हिंदी)',
    signaturePreviewLabel: 'Preview on card',
    generateBtn: 'Create my card link',
    nameRequiredError: 'Please write your name first.',
    nameInvalidError: 'Please use a simple, friendly name.',
    linkPreviewLabel: 'Your link',
    shareBannerNote: 'Advertisement',
    shareThankYou: 'Signed & ready to send',
    shareTitle: 'Your card is ready',
    shareSubtitle: 'Share it on WhatsApp with family and close friends.',
    whatsappBtn: 'Share on WhatsApp',
    copyLinkBtn: 'Copy link',
    copiedBtn: 'Link copied',
    nativeShareBtn: 'More apps',
    shareAgainBtn: 'Send again',
    previewGreetingBtn: 'Preview my card',
    editNameBtn: 'Edit name',
    whatsappPreviewHint: 'How it looks on WhatsApp',
    whatsappBubbleCaption: (sender: string) =>
      `${sender} sent you a New Year 2027 card. Tap the seal to read it.`,
    whatsappMessage: (sender: string, url: string) =>
      `${sender} sent you a Happy New Year 2027 card.\n\nTap the seal to open:\n${url}`,
    navAbout: 'About',
    navPrivacy: 'Privacy',
    navTerms: 'Terms',
    navContact: 'Contact',
    backHome: 'Back to card',
    dismissBanner: 'Hide banner',
  },
  hi: {
    dateStamp: '01 · 01 · 2027',
    footerQuote: '“अच्छी दुआएँ बाँटने से और खूबसूरत हो जाती हैं।”',
    countdownLabel: '2027 आने में',
    newYearHere: 'नया साल मुबारक, 2027',
    days: 'दि',
    hours: 'घं',
    mins: 'मि',
    secs: 'से',
    soundOn: 'ध्वनि चालू',
    soundOff: 'ध्वनि बंद',
    heroTitle: 'नया साल मुबारक',
    heroYear: '2027',
    heroSubtitleGeneric: 'किसी अपने ने आपके लिए नए साल का कार्ड भेजा है।',
    heroSubtitlePersonalized: (name: string) => `${name} ने आपके लिए नए साल का कार्ड भेजा है।`,
    tapToOpen: 'खोलने के लिए सील दबाएँ',
    noAdsPromise: 'कोई लॉगिन नहीं · बस 10 सेकंड',
    envelopeHint: 'आपकी चिट्ठी खुल रही है…',
    cardEyebrow: '1 जनवरी, 2027',
    cardHeading: 'नव वर्ष की हार्दिक शुभकामनाएँ',
    letterParagraphs: [
      'दुआ है कि नया साल आपके और आपके परिवार के लिए सुकून भरी सुबहें, दिल से निकलने वाली हँसी और अच्छी सेहत लेकर आए।',
      'आने वाले दिनों में छोटी-छोटी खुशियाँ यूँ ही मिलती रहें — और उन्हें जी भरकर जीने का वक्त भी मिले।',
      '2027 आपके लिए वाकई बहुत अच्छा रहे।',
    ],
    cardClosing: 'स्नेह सहित,',
    cardFromLabel: 'भेजने वाला',
    defaultSender: 'आपका अपना',
    celebrateBtn: 'अपना कार्ड बनाएँ',
    celebrationNote: 'आपके लिए एक खुशहाल और शांत 2027 की कामना।',
    replayBtn: 'फिर से जश्न',
    nowYourTurnTitle: 'अब आपकी बारी',
    nowYourTurnSubtitle: 'नीचे अपना नाम लिखें और अपनों को यही कार्ड भेजें।',
    createBtn: 'अपना नाम लिखें',
    inputLabel: 'आपका नाम',
    inputPlaceholder: 'अपना नाम लिखें (हिंदी या English)',
    signaturePreviewLabel: 'कार्ड पर ऐसा दिखेगा',
    generateBtn: 'मेरा कार्ड लिंक बनाएँ',
    nameRequiredError: 'कृपया पहले अपना नाम लिखें।',
    nameInvalidError: 'कृपया एक सही और शालीन नाम लिखें।',
    linkPreviewLabel: 'आपका लिंक',
    shareBannerNote: 'विज्ञापन',
    shareThankYou: 'कार्ड तैयार है',
    shareTitle: 'अब अपनों को भेजें',
    shareSubtitle: 'WhatsApp पर परिवार और दोस्तों के साथ साझा करें।',
    whatsappBtn: 'WhatsApp पर भेजें',
    copyLinkBtn: 'लिंक कॉपी करें',
    copiedBtn: 'कॉपी हो गया',
    nativeShareBtn: 'अन्य ऐप्स',
    shareAgainBtn: 'फिर से भेजें',
    previewGreetingBtn: 'मेरा कार्ड देखें',
    editNameBtn: 'नाम बदलें',
    whatsappPreviewHint: 'WhatsApp पर ऐसा दिखेगा',
    whatsappBubbleCaption: (sender: string) =>
      `${sender} ने आपके लिए नए साल 2027 का कार्ड भेजा है। पढ़ने के लिए खोलें।`,
    whatsappMessage: (sender: string, url: string) =>
      `${sender} ने आपके लिए नव वर्ष 2027 का एक कार्ड भेजा है।\n\nखोलने के लिए यहाँ दबाएँ:\n${url}`,
    navAbout: 'हमारे बारे में',
    navPrivacy: 'गोपनीयता',
    navTerms: 'नियम',
    navContact: 'संपर्क',
    backHome: 'कार्ड पर वापस',
    dismissBanner: 'बैनर छुपाएँ',
  },
}
