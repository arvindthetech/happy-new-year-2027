import { Volume2, VolumeX, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { festiveAudio } from '../utils/audio'

export function TopBar({ showBrand = true }: { showBrand?: boolean }) {
  const { lang, t, toggleLang } = useLanguage()
  const [soundEnabled, setSoundEnabled] = useState(() => festiveAudio.isEnabled())

  const handleToggleSound = () => {
    setSoundEnabled(festiveAudio.toggle())
  }

  return (
    <header className="relative z-20 flex w-full max-w-4xl items-center justify-between px-4 pt-4 pb-2 mx-auto sm:px-6 sm:pt-5">
      {showBrand ? (
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium tracking-wide text-[#FFF3C9]/90 transition hover:text-[#FFF3C9] glass-pill"
          aria-label={SITE_CONFIG.brandName}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F5C76B]" aria-hidden="true" />
          <span className="font-display text-xs tracking-[0.16em] uppercase">{SITE_CONFIG.brandName}</span>
        </Link>
      ) : (
        <div />
      )}

      <div className="flex items-center gap-2">
        <button
          id="lang-toggle-btn"
          type="button"
          onClick={toggleLang}
          className="glass-pill inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold tracking-wide text-slate-100 transition hover:border-[#F5C76B]/50 cursor-pointer"
          aria-label={lang === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}
        >
          <span className={lang === 'en' ? 'text-[#F5C76B]' : 'text-slate-400'}>EN</span>
          <span className="text-slate-500">|</span>
          <span className={lang === 'hi' ? 'text-[#F5C76B]' : 'text-slate-400'}>हिंदी</span>
        </button>

        <button
          id="sound-toggle-btn"
          type="button"
          onClick={handleToggleSound}
          className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-100 transition hover:border-[#F5C76B]/50 cursor-pointer"
          aria-label={soundEnabled ? t.soundOff : t.soundOn}
          title={soundEnabled ? t.soundOff : t.soundOn}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4 text-[#F5C76B]" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  )
}
