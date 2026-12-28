import { Volume2, VolumeX } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'
import { festiveAudio } from '../utils/audio'

export function TopBar({ showDate = true }: { showDate?: boolean }) {
  const { lang, t, toggleLang } = useLanguage()
  const [soundEnabled, setSoundEnabled] = useState(() => festiveAudio.isEnabled())

  const handleToggleSound = () => {
    setSoundEnabled(festiveAudio.toggle())
  }

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-4xl items-center justify-between px-4 pt-4 pb-2 sm:px-6 sm:pt-5">
      {showDate ? (
        <Link
          to="/"
          className="font-display text-sm font-semibold tracking-[0.22em] text-[#D9B878] transition hover:text-[#F5EFE2] sm:text-base"
          aria-label="New Year 2027 home"
        >
          {t.dateStamp}
        </Link>
      ) : (
        <div />
      )}

      <div className="flex items-center gap-2">
        <button
          id="lang-toggle-btn"
          type="button"
          onClick={toggleLang}
          className="quiet-control inline-flex h-10 items-center gap-1.5 rounded-md px-3.5 text-xs font-medium tracking-wide text-[#F5EFE2] transition cursor-pointer"
          aria-label={lang === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}
        >
          <span className={lang === 'en' ? 'text-[#E3C485] font-semibold' : 'text-[#9CA3AF]'}>
            EN
          </span>
          <span className="text-[#D9B878]/35">/</span>
          <span className={lang === 'hi' ? 'text-[#E3C485] font-semibold' : 'text-[#9CA3AF]'}>
            हिंदी
          </span>
        </button>

        <button
          id="sound-toggle-btn"
          type="button"
          onClick={handleToggleSound}
          className="quiet-control inline-flex h-10 w-10 items-center justify-center rounded-md text-[#F5EFE2] transition cursor-pointer"
          aria-label={soundEnabled ? t.soundOff : t.soundOn}
          title={soundEnabled ? t.soundOff : t.soundOn}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4 text-[#E3C485]" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  )
}
