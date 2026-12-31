import type { CardStyleId, CardStylePreset } from '../types/app'

export const CARD_STYLES: CardStylePreset[] = [
  {
    id: 'red-gold',
    label: {
      hi: 'रॉयल लाल-स्वर्ण',
      en: 'Royal Red & Gold',
    },
    outerBg: '#8E161A',
    frameColor: '#FFD54F',
    innerBg: '#FFFBF2',
    accentColor: '#C62828',
    headingColor: '#9E1B1B',
    bodyColor: '#2D1517',
    metaColor: '#6D4547',
    swatchClass: 'from-[#C62828] via-[#8E161A] to-[#FFD54F]',
    borderClass: 'border-[#C62828]',
    panelBgClass: 'bg-[#FFFBF2]',
    accentTextClass: 'text-[#C62828]',
    headingTextClass: 'text-[#9E1B1B]',
    bodyTextClass: 'text-[#2D1517]',
    dividerClass: 'bg-[#D99B16]/55',
  },
  {
    id: 'saffron',
    label: {
      hi: 'केसरिया मंगल',
      en: 'Saffron Festive',
    },
    outerBg: '#E65100',
    frameColor: '#FFD54F',
    innerBg: '#FFF9F0',
    accentColor: '#E65100',
    headingColor: '#B84000',
    bodyColor: '#331D0F',
    metaColor: '#7A4C2C',
    swatchClass: 'from-[#FF9800] via-[#E65100] to-[#FFD54F]',
    borderClass: 'border-[#E65100]',
    panelBgClass: 'bg-[#FFF9F0]',
    accentTextClass: 'text-[#D84D00]',
    headingTextClass: 'text-[#B84000]',
    bodyTextClass: 'text-[#331D0F]',
    dividerClass: 'bg-[#FF9800]/60',
  },
  {
    id: 'maroon',
    label: {
      hi: 'शाही मैरून',
      en: 'Classic Maroon',
    },
    outerBg: '#5C1018',
    frameColor: '#F5C953',
    innerBg: '#FFFDF7',
    accentColor: '#7B1E26',
    headingColor: '#5C1018',
    bodyColor: '#281214',
    metaColor: '#694044',
    swatchClass: 'from-[#7B1E26] via-[#5C1018] to-[#F5C953]',
    borderClass: 'border-[#6D131B]',
    panelBgClass: 'bg-[#FFFDF7]',
    accentTextClass: 'text-[#6D131B]',
    headingTextClass: 'text-[#5C1018]',
    bodyTextClass: 'text-[#281214]',
    dividerClass: 'bg-[#C9921A]/55',
  },
  {
    id: 'ivory-gold',
    label: {
      hi: 'शुभ श्वेत-स्वर्ण',
      en: 'Ivory & Gold',
    },
    outerBg: '#D4A017',
    frameColor: '#C62828',
    innerBg: '#FFFFFF',
    accentColor: '#B8840E',
    headingColor: '#8C1D1D',
    bodyColor: '#2E1E14',
    metaColor: '#705A45',
    swatchClass: 'from-[#FFFDF7] via-[#FFD54F] to-[#C62828]',
    borderClass: 'border-[#D4A017]',
    panelBgClass: 'bg-white',
    accentTextClass: 'text-[#B27B08]',
    headingTextClass: 'text-[#8C1D1D]',
    bodyTextClass: 'text-[#2E1E14]',
    dividerClass: 'bg-[#C62828]/45',
  },
]

export const DEFAULT_CARD_STYLE: CardStyleId = 'red-gold'

export function getCardStyle(id?: string | null): CardStylePreset {
  return CARD_STYLES.find((s) => s.id === id) || CARD_STYLES[0]
}
