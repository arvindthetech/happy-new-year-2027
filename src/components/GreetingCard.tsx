import { ArrowDown } from 'lucide-react'
import { getCardStyle } from '../config/cardStyles'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import type { CardPayload } from '../types/app'
import { resolveCardMessage } from '../utils/share'
import { DiyaMotif, FestiveDivider } from './StationeryFlourish'

interface GreetingCardProps {
  payload: CardPayload
  compact?: boolean
}

/**
 * High-readability Hindi-first festive greeting card designed for 40+ Indian readers.
 * Renders the chosen style preset, receiver salutation, Hindi wish, sender name,
 * and subtle viral watermark footer.
 */
export function GreetingCard({ payload, compact = false }: GreetingCardProps) {
  const { t } = useLanguage()
  const style = getCardStyle(payload.style)
  const message = resolveCardMessage(payload)
  const receiver = payload.to?.trim() || t.defaultReceiver
  const sender = payload.from.trim() || t.defaultSender

  return (
    <article
      className="w-full max-w-md rounded-2xl p-2.5 sm:p-3 shadow-[0_18px_42px_rgba(109,19,27,0.16)]"
      style={{ backgroundColor: style.outerBg }}
    >
      <div
        className={`relative rounded-xl border-2 ${compact ? 'px-5 py-6' : 'px-6 py-8 sm:px-8 sm:py-9'} text-center`}
        style={{
          backgroundColor: style.innerBg,
          borderColor: style.frameColor,
        }}
      >
        {/* Top inner hairline dots */}
        <div
          className="pointer-events-none mx-auto mb-3 flex items-center justify-center gap-2 opacity-80"
          aria-hidden="true"
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: style.frameColor }} />
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: style.accentColor }} />
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: style.frameColor }} />
        </div>

        <div className="flex justify-center">
          <DiyaMotif color={style.accentColor} className={compact ? 'h-8 w-10' : 'h-10 w-12'} />
        </div>

        <h2
          className={`mt-2.5 font-bold leading-snug ${compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-[1.75rem]'}`}
          style={{ color: style.headingColor }}
        >
          {t.cardHeading}
        </h2>

        <FestiveDivider className="my-4" barClass={style.dividerClass} />

        {/* Receiver salutation */}
        <p
          className={`font-semibold leading-relaxed ${compact ? 'text-base' : 'text-lg'}`}
          style={{ color: style.accentColor }}
        >
          {payload.to?.trim() ? `${t.receiverPrefix} ${receiver},` : `${receiver},`}
        </p>

        {/* Heartfelt Hindi Greeting Message */}
        <p
          className={`mt-3 font-medium leading-[1.82] ${compact ? 'text-[15.5px]' : 'text-[17px] sm:text-[18px]'}`}
          style={{ color: style.bodyColor }}
        >
          {message}
        </p>

        {/* Sender Sign-off */}
        <div
          className="mt-6 border-t pt-4"
          style={{ borderColor: `${style.accentColor}33` }}
        >
          <p className="text-sm font-medium" style={{ color: style.metaColor }}>
            {t.senderClosing}
          </p>
          <p
            id="card-sender-name"
            className={`mt-0.5 font-bold break-words ${compact ? 'text-xl' : 'text-2xl sm:text-[1.65rem]'}`}
            style={{ color: style.headingColor }}
          >
            {sender}
          </p>
        </div>

        {/* Subtle Viral Watermark */}
        <div
          className="mt-5 rounded-lg px-3 py-2 text-center"
          style={{ backgroundColor: `${style.frameColor}22` }}
        >
          <p
            className="inline-flex items-center justify-center gap-1 text-[11px] font-medium"
            style={{ color: style.metaColor }}
          >
            <span>{t.watermarkLine}</span>
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </p>
          <p
            className="mt-0.5 text-xs font-bold break-all"
            style={{ color: style.headingColor }}
          >
            {SITE_CONFIG.displayDomain}
          </p>
        </div>
      </div>
    </article>
  )
}
