import type { WishCategory, WishTemplate } from '../types/app'

export const WISH_CATEGORIES: { id: WishCategory; label: { hi: string; en: string } }[] = [
  { id: 'traditional', label: { hi: 'पारंपरिक', en: 'Traditional' } },
  { id: 'family', label: { hi: 'पारिवारिक', en: 'Family' } },
  { id: 'short', label: { hi: 'छोटा संदेश', en: 'Short' } },
  { id: 'religious', label: { hi: 'धार्मिक', en: 'Religious' } },
]

/**
 * 20 unique, warm, respectful Hindi New Year 2027 greeting templates
 * written specifically for Indian families and 40+ readers.
 */
export const HINDI_WISH_TEMPLATES: WishTemplate[] = [
  // पारंपरिक (Traditional)
  {
    id: 'trad-1',
    category: 'traditional',
    text: 'ईश्वर करे यह नया वर्ष आपके जीवन में सुख, शांति, समृद्धि और उत्तम स्वास्थ्य लेकर आए। आपके सभी सपने पूरे हों। आपको एवं आपके पूरे परिवार को नव वर्ष 2027 की हार्दिक शुभकामनाएँ।',
  },
  {
    id: 'trad-2',
    category: 'traditional',
    text: 'नव वर्ष की नई सुबह आपके घर-आँगन को खुशियों, उमंग और सकारात्मक ऊर्जा से भर दे। आपके हर प्रयास में सफलता मिले और मान-सम्मान बढ़े। शुभ नव वर्ष 2027।',
  },
  {
    id: 'trad-3',
    category: 'traditional',
    text: 'नया साल आपके जीवन में नई आशाएँ और मीठी यादें लेकर आए। आप सदैव स्वस्थ, प्रसन्न और खुशहाल रहें, यही हमारी सच्ची कामना है। नव वर्ष 2027 मंगलमय हो।',
  },
  {
    id: 'trad-4',
    category: 'traditional',
    text: 'जैसे सूरज की पहली किरण अँधेरे को दूर करती है, वैसे ही यह नया वर्ष आपके जीवन की सभी चिंताओं को दूर कर नई रोशनी फैलाए। हार्दिक शुभकामनाएँ।',
  },
  {
    id: 'trad-5',
    category: 'traditional',
    text: 'हृदय से यही दुआ है कि आने वाला साल आपके जीवन में सौभाग्य, सद्भाव और अपार खुशियाँ लेकर आए। आपको सादर नव वर्ष 2027 की ढेरों शुभकामनाएँ।',
  },

  // पारिवारिक (Family)
  {
    id: 'fam-1',
    category: 'family',
    text: 'बीता हुआ वर्ष आपकी सभी परेशानियाँ साथ ले जाए और नया वर्ष खुशियों, सफलता और समृद्धि से भर दे। आपको और आपके परिवार को नव वर्ष की हार्दिक शुभकामनाएँ।',
  },
  {
    id: 'fam-2',
    category: 'family',
    text: 'आपके घर में सदा प्रेम, अपनापन और हँसी-खुशी का वास रहे। बड़ों का आशीर्वाद और बच्चों की मुस्कान यूँ ही बनी रहे। पूरे परिवार को शुभ नव वर्ष 2027।',
  },
  {
    id: 'fam-3',
    category: 'family',
    text: 'नया साल अपनों के साथ बिताए खूबसूरत पलों से सजा रहे। आपके परिवार का हर सदस्य स्वस्थ, सुरक्षित और खुश रहे, यही हमारी दिली कामना है।',
  },
  {
    id: 'fam-4',
    category: 'family',
    text: 'रिश्तों में मिठास बढ़े, घर में सुख-शांति कायम रहे और हर दिन किसी नए आनंद के साथ शुरू हो। आपके समस्त परिवार को नव वर्ष 2027 की हार्दिक बधाई।',
  },
  {
    id: 'fam-5',
    category: 'family',
    text: 'आपका परिवार यूँ ही एक-दूसरे की ताकत बना रहे और आने वाला हर महीना आपके जीवन में बरकत व संतोष लेकर आए। नया साल मुबारक हो।',
  },

  // छोटा संदेश (Short)
  {
    id: 'short-1',
    category: 'short',
    text: 'नया साल आपके जीवन में नई खुशियाँ, नया उत्साह और नई सफलताएँ लेकर आए। शुभ नव वर्ष।',
  },
  {
    id: 'short-2',
    category: 'short',
    text: 'आपका हर दिन मंगलमय हो और घर-परिवार में सदैव सुख-शांति बनी रहे। नव वर्ष 2027 की शुभकामनाएँ।',
  },
  {
    id: 'short-3',
    category: 'short',
    text: 'अच्छी सेहत, सच्ची मुस्कान और अपार सफलता के साथ नया साल आपका स्वागत करे। शुभ नव वर्ष 2027।',
  },
  {
    id: 'short-4',
    category: 'short',
    text: 'नई शुरुआत, नई उम्मीदें और ढेर सारी खुशियाँ — आपको नया साल बहुत-बहुत मुबारक हो।',
  },
  {
    id: 'short-5',
    category: 'short',
    text: 'सदा मुस्कुराते रहें, स्वस्थ रहें और आगे बढ़ते रहें। आपको नव वर्ष 2027 की हार्दिक शुभकामनाएँ।',
  },

  // धार्मिक (Religious)
  {
    id: 'rel-1',
    category: 'religious',
    text: 'भगवान की कृपा सदैव आप पर बनी रहे। नया वर्ष आपके जीवन में सुख, शांति और समृद्धि लेकर आए। नव वर्ष मंगलमय हो।',
  },
  {
    id: 'rel-2',
    category: 'religious',
    text: 'प्रभु के आशीर्वाद से आपका हर कार्य निर्विघ्न पूर्ण हो और घर में सदा शुभता व आनंद का वास रहे। आपको सपरिवार नव वर्ष 2027 की हार्दिक शुभकामनाएँ।',
  },
  {
    id: 'rel-3',
    category: 'religious',
    text: 'माँ लक्ष्मी और भगवान गणेश की कृपा से आपके जीवन में आरोग्य, धन-धान्य और शांति निरंतर बढ़ती रहे। शुभ नव वर्ष 2027।',
  },
  {
    id: 'rel-4',
    category: 'religious',
    text: 'ईश्वर आपको उत्तम स्वास्थ्य, धैर्य और सद्बुद्धि प्रदान करें। आपकी हर शुभ मनोकामना पूर्ण हो। नव वर्ष 2027 मंगलमय हो।',
  },
  {
    id: 'rel-5',
    category: 'religious',
    text: 'सद्गुरु और ईश्वर की असीम दया आप व आपके परिवार पर सदैव बरसती रहे। आपका आने वाला हर दिन पावन और आनंदमय हो।',
  },
]

export const DEFAULT_WISH_ID = 'trad-1'

export function getWishById(id?: string | null): WishTemplate {
  return HINDI_WISH_TEMPLATES.find((w) => w.id === id) || HINDI_WISH_TEMPLATES[0]
}

export function getWishesByCategory(category: WishCategory): WishTemplate[] {
  return HINDI_WISH_TEMPLATES.filter((w) => w.category === category)
}
