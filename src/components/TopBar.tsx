import { Volume2, VolumeX } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'
import { festiveAudio } from '../utils/audio'
import { DiyaMotif } from './StationeryFlourish'

export function TopBar({ showBadge = true }: { showBadge?: boolean }) {
  const { t, toggleLang } = useLanguage()
  const [soundEnabled, setSoundEnabled] = useState(() => festiveAudio.isEnabled())

  const handleToggleSound = () => {
    setSoundEnabled(festiveAudio.toggle())
  }

  return (
    <div className="relative z-20 w-full">
      <div className="toran-stripe" aria-hidden="true" />
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-4 pt-3 pb-2 sm:px-6 sm:pt-4">
        {showBadge ? (
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-bold tracking-wide text-[#8E161A] transition hover:text-[#C62828] sm:text-base"
            aria-label={t.siteBadge}
          >
            <DiyaMotif className="h-5 w-6 shrink-0" />
            <span>{t.siteBadge}</span>
          </Link>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-2">
          <button
            id="lang-toggle-btn"
            type="button"
            onClick={toggleLang}
            className="festive-pill inline-flex h-9 items-center rounded-full px-3 text-xs font-semibold transition cursor-pointer"
            aria-label="Toggle language between Hindi and English"
          >
            {t.switchLangLabel}
          </button>

          <button
            id="sound-toggle-btn"
            type="button"
            onClick={handleToggleSound}
            className="festive-pill inline-flex h-9 w-9 items-center justify-center rounded-full transition cursor-pointer"
            aria-label={soundEnabled ? t.soundOff : t.soundOn}
            title={soundEnabled ? t.soundOff : t.soundOn}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[#C62828]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#6B4B4E]" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>
    </div>
  )
}
