import type { GiftIdea, SiteConfig } from '../types/app'

const envUrl = import.meta.env.VITE_SITE_URL?.trim()

export const SITE_CONFIG: SiteConfig = {
  brandName: import.meta.env.VITE_SITE_NAME?.trim() || 'WishGlow',
  year: 2027,
  siteUrl: envUrl && envUrl.startsWith('http')
    ? envUrl.replace(/\/+$/, '')
    : (typeof window !== 'undefined' ? window.location.origin : 'https://happy-new-year-2027.pages.dev'),
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'hello@wishglow.in',
  gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || '',
  maxNameLength: 30,
  ads: {
    enabled: import.meta.env.VITE_ENABLE_ADS === 'true',
    clientId: import.meta.env.VITE_AD_CLIENT_ID?.trim() || '',
    nativeSlotId: import.meta.env.VITE_NATIVE_AD_SLOT_ID?.trim() || '',
    bannerSlotId: import.meta.env.VITE_BANNER_AD_SLOT_ID?.trim() || '',
    enableAffiliateFallback: import.meta.env.VITE_ENABLE_AFFILIATE_FALLBACK !== 'false',
  },
}

/**
 * Curated, family-friendly New Year gift ideas shown only in the post-celebration
 * native slot when third-party ads are not yet enabled. Replace hrefs with your
 * approved affiliate links once enrolled.
 */
export const FEATURED_GIFT_IDEAS: GiftIdea[] = [
  {
    id: 'gift-sweets',
    title: {
      en: 'New Year Sweet & Dry Fruit Hampers',
      hi: 'नए साल के मिठाई और ड्राई फ्रूट हैंपर',
    },
    subtitle: {
      en: 'Warm festive gift boxes delivered to family & friends across India.',
      hi: 'परिवार और दोस्तों के लिए खास फेस्टिव गिफ्ट बॉक्स।',
    },
    tag: {
      en: 'Popular Gift',
      hi: 'लोकप्रिय उपहार',
    },
    href: 'https://www.amazon.in/s?k=new+year+dry+fruit+gift+box',
  },
  {
    id: 'gift-journal',
    title: {
      en: '2027 Gratitude Planner & Diary',
      hi: '2027 प्लानर और डायरी',
    },
    subtitle: {
      en: 'Start the year peacefully with a classic hardcover keepsake journal.',
      hi: 'नई शुरुआत के लिए एक खूबसूरत 2027 डायरी।',
    },
    tag: {
      en: 'Top Pick',
      hi: 'खास पसंद',
    },
    href: 'https://www.amazon.in/s?k=2027+hardcover+planner+diary',
  },
]
