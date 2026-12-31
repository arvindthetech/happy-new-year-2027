import type { Language } from '../types/app'

export interface Translations {
  siteBadge: string
  footerBlessing: string
  switchLangLabel: string
  soundOn: string
  soundOff: string
  heroTitle: string
  heroDescription: string
  heroPrimaryBtn: string
  heroFreeNote: string
  sharedHeroSubtitle: (name: string) => string
  tapToOpen: string
  envelopeHint: string
  cardHeading: string
  defaultReceiver: string
  receiverPrefix: string
  defaultSender: string
  senderClosing: string
  watermarkLine: string
  downloadBtn: string
  downloadingBtn: string
  downloadedToast: string
  whatsappBtn: string
  copyLinkBtn: string
  copiedBtn: string
  createOwnBtn: string
  replayBtn: string
  createPageTitle: string
  createPageSubtitle: string
  yourNameLabel: string
  yourNamePlaceholder: string
  receiverNameLabel: string
  receiverNamePlaceholder: string
  chooseStyleLabel: string
  messageLabel: string
  shuffleWishBtn: string
  customMessageHint: string
  generateBtn: string
  nameRequiredError: string
  nameInvalidError: string
  livePreviewLabel: string
  sharePageTitle: string
  sharePageSubtitle: string
  shareAgainBtn: string
  previewCardBtn: string
  editCardBtn: string
  adLabel: string
  dismissBanner: string
  whatsappMessage: (sender: string, url: string) => string
  navAbout: string
  navPrivacy: string
  navTerms: string
  navContact: string
  backHome: string
}

export const TRANSLATIONS: Record<Language, Translations> = {
  hi: {
    siteBadge: 'शुभ नव वर्ष 2027',
    footerBlessing: 'ईश्वर करे नया वर्ष आपके जीवन में सुख, शांति और समृद्धि लेकर आए।',
    switchLangLabel: 'English',
    soundOn: 'ध्वनि चालू करें',
    soundOff: 'ध्वनि बंद करें',
    heroTitle: 'नव वर्ष 2027 की हार्दिक शुभकामनाएँ',
    heroDescription: 'अपना नाम लिखें और अपनों के लिए प्यारा सा नया साल कार्ड बनाएँ।',
    heroPrimaryBtn: 'शुभकामना बनाइए',
    heroFreeNote: 'बिल्कुल मुफ्त है, कोई लॉगिन नहीं लगता।',
    sharedHeroSubtitle: (name: string) => `${name} ने आपके लिए नव वर्ष 2027 का शुभकामना कार्ड भेजा है।`,
    tapToOpen: 'खोलने के लिए यहाँ दबाएँ',
    envelopeHint: 'आपका शुभकामना कार्ड खुल रहा है…',
    cardHeading: 'नव वर्ष 2027 की हार्दिक शुभकामनाएँ',
    defaultReceiver: 'आपको एवं आपके पूरे परिवार को',
    receiverPrefix: 'प्रिय',
    defaultSender: 'शुभचिंतक',
    senderClosing: 'शुभकामनाओं सहित,',
    watermarkLine: 'अपना कार्ड भी बनाएँ',
    downloadBtn: 'डाउनलोड करें',
    downloadingBtn: 'कार्ड तैयार हो रहा है…',
    downloadedToast: 'कार्ड डाउनलोड हो गया',
    whatsappBtn: 'WhatsApp पर भेजें',
    copyLinkBtn: 'लिंक कॉपी करें',
    copiedBtn: 'लिंक कॉपी हो गया',
    createOwnBtn: 'अपना कार्ड बनाएँ',
    replayBtn: 'फिर से देखें',
    createPageTitle: 'अपना शुभकामना कार्ड बनाएँ',
    createPageSubtitle: 'बस अपना नाम लिखें और अपना संदेश चुनें।',
    yourNameLabel: 'आपका नाम',
    yourNamePlaceholder: 'जैसे: रमेश शर्मा, प्रिया, अरविंद',
    receiverNameLabel: 'जिनके लिए शुभकामना (ऐच्छिक)',
    receiverNamePlaceholder: 'जैसे: वर्मा परिवार, माँ-पापा, अमित जी',
    chooseStyleLabel: 'डिज़ाइन चुनें',
    messageLabel: 'शुभकामना संदेश',
    shuffleWishBtn: 'दूसरा संदेश चुनें',
    customMessageHint: 'चाहें तो संदेश में अपने हिसाब से बदलाव कर लें।',
    generateBtn: 'शुभकामना बनाएँ',
    nameRequiredError: 'कृपया पहले अपना नाम लिखें।',
    nameInvalidError: 'कृपया सही नाम लिखें।',
    livePreviewLabel: 'आपका कार्ड ऐसा दिखेगा',
    sharePageTitle: 'आपका शुभकामना कार्ड तैयार है',
    sharePageSubtitle: 'सीधे WhatsApp पर भेजें या फ़ोन में सेव कर लें।',
    shareAgainBtn: 'फिर से भेजें',
    previewCardBtn: 'पूरा कार्ड देखें',
    editCardBtn: 'नाम या संदेश बदलें',
    adLabel: 'विज्ञापन',
    dismissBanner: 'बैनर हटाएँ',
    whatsappMessage: (sender: string, url: string) =>
      `*${sender}* ने आपको *नव वर्ष 2027 की हार्दिक शुभकामनाएँ* भेजी हैं।\n\nकार्ड देखने और अपना कार्ड बनाने के लिए यहाँ खोलें:\n${url}`,
    navAbout: 'हमारे बारे में',
    navPrivacy: 'गोपनीयता नीति',
    navTerms: 'नियम एवं शर्तें',
    navContact: 'संपर्क करें',
    backHome: 'मुख्य पेज पर जाएँ',
  },
  en: {
    siteBadge: 'Happy New Year 2027',
    footerBlessing: 'May the coming year bring peace, good health, and happiness to your home.',
    switchLangLabel: 'हिंदी',
    soundOn: 'Turn sound on',
    soundOff: 'Turn sound off',
    heroTitle: 'नव वर्ष 2027 की हार्दिक शुभकामनाएँ',
    heroDescription: 'Write your name and make a warm New Year card for your family and friends.',
    heroPrimaryBtn: 'Create Greeting',
    heroFreeNote: 'Free to use, no login needed.',
    sharedHeroSubtitle: (name: string) => `${name} sent you a New Year 2027 greeting card.`,
    tapToOpen: 'Tap to Open',
    envelopeHint: 'Opening your greeting card…',
    cardHeading: 'नव वर्ष 2027 की हार्दिक शुभकामनाएँ',
    defaultReceiver: 'आपको एवं आपके पूरे परिवार को',
    receiverPrefix: 'प्रिय',
    defaultSender: 'Well-wisher',
    senderClosing: 'With warm wishes,',
    watermarkLine: 'अपना कार्ड भी बनाएँ',
    downloadBtn: 'Download Card',
    downloadingBtn: 'Preparing card…',
    downloadedToast: 'Card downloaded',
    whatsappBtn: 'Send on WhatsApp',
    copyLinkBtn: 'Copy Link',
    copiedBtn: 'Link Copied',
    createOwnBtn: 'Create Your Card',
    replayBtn: 'Replay celebration',
    createPageTitle: 'Create Your Greeting Card',
    createPageSubtitle: 'Just enter your name and pick a message.',
    yourNameLabel: 'Your Name',
    yourNamePlaceholder: 'e.g. Ramesh Sharma, Priya, Arvind',
    receiverNameLabel: 'Receiver Name (Optional)',
    receiverNamePlaceholder: 'e.g. Verma Family, Mom & Dad, Amit ji',
    chooseStyleLabel: 'Choose Style',
    messageLabel: 'Greeting Message',
    shuffleWishBtn: 'Pick another wish',
    customMessageHint: 'Feel free to edit the message below.',
    generateBtn: 'Generate Card',
    nameRequiredError: 'Please enter your name first.',
    nameInvalidError: 'Please enter a valid name.',
    livePreviewLabel: 'Live Card Preview',
    sharePageTitle: 'Your Greeting Card is Ready',
    sharePageSubtitle: 'Send it straight to WhatsApp or save it to your phone.',
    shareAgainBtn: 'Share Again',
    previewCardBtn: 'Preview full card',
    editCardBtn: 'Edit name or message',
    adLabel: 'Advertisement',
    dismissBanner: 'Hide banner',
    whatsappMessage: (sender: string, url: string) =>
      `*${sender}* ने आपको *नव वर्ष 2027 की हार्दिक शुभकामनाएँ* भेजी हैं।\n\nकार्ड देखने और अपना कार्ड बनाने के लिए यहाँ खोलें:\n${url}`,
    navAbout: 'About',
    navPrivacy: 'Privacy',
    navTerms: 'Terms',
    navContact: 'Contact',
    backHome: 'Back to Home',
  },
}
