import type { Language } from '../types/app'

export interface Translations {
  loaderText: string
  countdownLabel: string
  newYearHere: string
  days: string
  hours: string
  mins: string
  secs: string
  soundOn: string
  soundOff: string
  heroEyebrow: string
  heroTitle: string
  heroSubtitleGeneric: string
  heroSubtitlePersonalized: (name: string) => string
  tapToOpen: string
  noAdsPromise: string
  envelopeHint: string
  openingText: string
  cardHeading: string
  cardIntro: string
  wishes: string[]
  cardFromLabel: string
  defaultSender: string
  celebrationTitle: string
  celebrationSubtitle: string
  continueBtn: string
  replayBtn: string
  sponsoredLabel: string
  adPlaceholderTitle: string
  adPlaceholderDesc: string
  exploreBtn: string
  nowYourTurnTitle: string
  nowYourTurnSubtitle: string
  createBtn: string
  inputLabel: string
  inputPlaceholder: string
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
  whatsappMessage: (sender: string, url: string) => string
  footerTagline: string
  navAbout: string
  navPrivacy: string
  navTerms: string
  navContact: string
  backHome: string
  closeLabel: string
  dismissBanner: string
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    loaderText: 'Preparing your surprise…',
    countdownLabel: 'Counting down to 2027',
    newYearHere: 'Welcome to 2027',
    days: 'd',
    hours: 'h',
    mins: 'm',
    secs: 's',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    heroEyebrow: 'A Personal Celebration',
    heroTitle: 'HAPPY NEW YEAR 2027',
    heroSubtitleGeneric: 'Someone special has sent you a surprise.',
    heroSubtitlePersonalized: (name: string) => `${name} has sent you a special surprise.`,
    tapToOpen: 'Tap to Open',
    noAdsPromise: '100% free · No sign-up needed',
    envelopeHint: 'Unsealing your midnight greeting…',
    openingText: 'Opening your card',
    cardHeading: 'Happy New Year 2027',
    cardIntro: 'May your year be filled with',
    wishes: [
      'Happiness',
      'Love',
      'Peace',
      'Success',
      'Good Health',
      'Beautiful Memories',
    ],
    cardFromLabel: 'With love, from',
    defaultSender: 'Someone Special',
    celebrationTitle: 'Cheers to 2027!',
    celebrationSubtitle: 'May every day bring fresh joy and golden moments.',
    continueBtn: 'Continue',
    replayBtn: 'Replay sparkles',
    sponsoredLabel: 'Sponsored · Family-Friendly',
    adPlaceholderTitle: 'Celebrate 2027 Thoughtfully',
    adPlaceholderDesc: 'Curated New Year gift ideas & greeting keepsakes — never interrupting your wish.',
    exploreBtn: 'Explore Ideas',
    nowYourTurnTitle: 'Now it’s your turn',
    nowYourTurnSubtitle: 'Send this magical greeting with your own name in 5 seconds.',
    createBtn: 'Create My Greeting',
    inputLabel: 'Enter your name',
    inputPlaceholder: 'e.g. Arvind, Priya, या आपका नाम',
    generateBtn: 'Generate Greeting',
    nameRequiredError: 'Please enter your name to create your link.',
    nameInvalidError: 'Please use a friendly name (letters, spaces, or Hindi text).',
    linkPreviewLabel: 'Your personal link',
    shareBannerNote: 'Advertisement',
    shareThankYou: 'Thank you for spreading joy!',
    shareTitle: 'Your 2027 Greeting is Ready',
    shareSubtitle: 'Tap below to send it to family & friends on WhatsApp.',
    whatsappBtn: 'Share on WhatsApp',
    copyLinkBtn: 'Copy Link',
    copiedBtn: 'Copied!',
    nativeShareBtn: 'More Apps',
    shareAgainBtn: 'Share Again',
    previewGreetingBtn: 'Preview My Greeting',
    editNameBtn: 'Change Name',
    whatsappPreviewHint: 'WhatsApp Preview',
    whatsappMessage: (sender: string, url: string) =>
      `✨ *${sender}* has sent you a special *Happy New Year 2027* surprise! 💌\n\nTap the heart to open your glowing envelope:\n${url}`,
    footerTagline: 'Spread warmth. Tap, enjoy, share.',
    navAbout: 'About',
    navPrivacy: 'Privacy',
    navTerms: 'Terms',
    navContact: 'Contact',
    backHome: 'Back to Greeting',
    closeLabel: 'Close',
    dismissBanner: 'Hide banner',
  },
  hi: {
    loaderText: 'आपका सरप्राइज़ तैयार हो रहा है…',
    countdownLabel: '2027 के आने में शेष समय',
    newYearHere: 'नव वर्ष 2027 की हार्दिक शुभकामनाएँ',
    days: 'दि',
    hours: 'घं',
    mins: 'मि',
    secs: 'से',
    soundOn: 'ध्वनि चालू',
    soundOff: 'ध्वनि बंद',
    heroEyebrow: 'आपके लिए एक खास संदेश',
    heroTitle: 'HAPPY NEW YEAR 2027',
    heroSubtitleGeneric: 'किसी खास ने आपके लिए एक सरप्राइज़ भेजा है।',
    heroSubtitlePersonalized: (name: string) => `${name} ने आपके लिए एक खास सरप्राइज़ भेजा है।`,
    tapToOpen: 'खोलने के लिए दिल दबाएँ',
    noAdsPromise: 'बिल्कुल मुफ्त · कोई लॉगिन नहीं',
    envelopeHint: 'आपका शुभकामना संदेश खुल रहा है…',
    openingText: 'कार्ड खुल रहा है',
    cardHeading: 'नव वर्ष 2027 की शुभकामनाएँ',
    cardIntro: 'आपका आने वाला वर्ष भरा रहे',
    wishes: [
      'खुशियों से',
      'प्यार से',
      'शांति से',
      'सफलता से',
      'अच्छे स्वास्थ्य से',
      'खूबसूरत यादों से',
    ],
    cardFromLabel: 'स्नेह सहित, भेजने वाला',
    defaultSender: 'आपका अपना',
    celebrationTitle: 'नया साल मुबारक हो 2027!',
    celebrationSubtitle: 'हर नया दिन आपके जीवन में नई खुशियाँ और रोशनी लाए।',
    continueBtn: 'आगे बढ़ें',
    replayBtn: 'फिर से आतिशबाज़ी',
    sponsoredLabel: 'प्रायोजित · परिवार के अनुकूल',
    adPlaceholderTitle: '2027 की शुरुआत खास बनाएं',
    adPlaceholderDesc: 'अपनों के लिए चुनिंदा गिफ्ट आइडियाज़ — आपकी भावनाओं के बिना किसी रुकावट के।',
    exploreBtn: 'आइडियाज़ देखें',
    nowYourTurnTitle: 'अब आपकी बारी है',
    nowYourTurnSubtitle: 'केवल अपना नाम लिखें और 5 सेकंड में अपनों को शुभकामनाएँ भेजें।',
    createBtn: 'अपना कार्ड बनाएं',
    inputLabel: 'अपना नाम लिखें',
    inputPlaceholder: 'जैसे: अरविंद, प्रिया, या आपका नाम',
    generateBtn: 'शुभकामना लिंक बनाएं',
    nameRequiredError: 'कृपया अपना नाम लिखें।',
    nameInvalidError: 'कृपया एक सही और शालीन नाम लिखें।',
    linkPreviewLabel: 'आपका निजी लिंक',
    shareBannerNote: 'विज्ञापन',
    shareThankYou: 'खुशियाँ बाँटने के लिए धन्यवाद!',
    shareTitle: 'आपका 2027 कार्ड तैयार है',
    shareSubtitle: 'नीचे दिए गए बटन से WhatsApp पर परिवार और दोस्तों को भेजें।',
    whatsappBtn: 'WhatsApp पर भेजें',
    copyLinkBtn: 'लिंक कॉपी करें',
    copiedBtn: 'कॉपी हो गया!',
    nativeShareBtn: 'अन्य ऐप्स',
    shareAgainBtn: 'फिर से भेजें',
    previewGreetingBtn: 'मेरा कार्ड देखें',
    editNameBtn: 'नाम बदलें',
    whatsappPreviewHint: 'WhatsApp पर ऐसा दिखेगा',
    whatsappMessage: (sender: string, url: string) =>
      `✨ *${sender}* ने आपके लिए *नव वर्ष 2027* का एक खास सरप्राइज़ भेजा है! 💌\n\nखोलने के लिए नीचे क्लिक करें:\n${url}`,
    footerTagline: 'प्यार बाँटें। खोलें, मुस्कुराएँ, भेजें।',
    navAbout: 'हमारे बारे में',
    navPrivacy: 'गोपनीयता',
    navTerms: 'नियम',
    navContact: 'संपर्क',
    backHome: 'मुख्य पेज पर जाएँ',
    closeLabel: 'बंद करें',
    dismissBanner: 'बैनर छुपाएँ',
  },
}
