# WishGlow — Happy New Year 2027 ✨

A fast, mobile-first, viral **Happy New Year 2027** personalized greeting web app designed for **zero-friction WhatsApp sharing** across English and Hindi speaking audiences.

**Tap → Enjoy → Share → Repeat.**

## Features

- **Zero backend / zero login:** Sender names travel safely inside URL query parameters (`?from=Arvind`).
- **Dynamic WhatsApp previews at the edge:** Cloudflare Worker (`worker/index.ts` + `wrangler.jsonc`) injects personalized `og:title` and `og:description` tags before WhatsApp crawls the link, while static assets remain CDN-direct with zero Worker invocations.
- **Midnight Aurora Gold UI:** Glassmorphism, flowing aurora sky, adaptive 60fps canvas snow + distant fireworks, and `prefers-reduced-motion` support.
- **Bilingual (`EN | हिंदी`):** One-tap switcher with automatic Hindi browser detection and crisp `Noto Sans Devanagari` typography.
- **0 KB festive audio:** Synthesized Web Audio API chimes triggered only on user gesture.
- **Multi-route architecture:**
  - `/` — Hero landing screen + live countdown + pulsing heart CTA (no ads)
  - `/open` — 3D envelope opening → greeting card → 5s fireworks & confetti → continue + optional native ad slot
  - `/create` — Single-field link generator + live URL preview + optional dismissible banner slot
  - `/share` — WhatsApp preview card + one-tap WhatsApp share + WebView-safe copy link + native share
  - `/about`, `/privacy`, `/terms`, `/contact`, `*` (404) & React `ErrorBoundary`
- **Family-safe, sandboxed ad architecture:** Affiliate links removed. Real ads (Adsterra Native Banner + Static `320×50` Banner) run inside a locked-down `<iframe sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox">` — blocking tab redirects, fake alert modals, and forced APK/virus downloads. Instant kill-switch via `VITE_ENABLE_ADS=false`.

### Ad Placement Map (Path 2)
- `/` (Landing) → **No ads**
- `/open` → Sticky `320×50` bottom banner + Native Banner on the Continue stage
- `/create` → Sticky `320×50` bottom banner (auto-hides while mobile keyboard is open)
- `/share` → Sticky `320×50` bottom banner (clear buffer gap below WhatsApp / Copy buttons)
- `/about`, `/contact` → Non-sticky inline `320×50` footer banner
- `/privacy`, `/terms`, `404` → **No ads**

### Adsterra Safety Checklist (Before Setting `VITE_ENABLE_ADS=true`)
1. Only create **Native Banner** and **Banner (`320×50`)** ad units. Do **NOT** enable Popunder, Direct Link, Push Notifications, or Social Bar.
2. In Adsterra ad unit settings, exclude **Erotic/Adult**, **Alert/Software/Download**, **Gambling/Betting**, and **Sound/Autoplay**.
3. Message Adsterra 24/7 Partner Care live chat: *"Please lock my zones to Mainstream/Family-Safe only and block adult, gambling, software/APK downloads, fake virus warnings, and alert ads."*
4. Copy the banner key + HTTPS `invoke.js` URL and native container ID + HTTPS `invoke.js` URL into Cloudflare Workers Environment Variables (see `.env.example`), then set `VITE_ENABLE_ADS=true`.
5. Test on an Android phone using Jio/Airtel 4G mobile data (incognito) before sharing widely.

## Local Development

```bash
npm install
npm run dev
```

## Testing & Production Build

```bash
npx vitest run
npm run build
```

## Free Deployment (Cloudflare Workers with Static Assets)

1. Connect this GitHub repository (`arvindthetech/happy-new-year-2027`) in **Cloudflare Workers & Pages**.
2. Build command: `npm run build`
3. Deploy command: `npx wrangler deploy`
4. Preview command: `npx wrangler preview`
5. Set environment variable `NODE_VERSION=22` (plus optional variables from `.env.example`).
6. `wrangler.jsonc` and `worker/index.ts` handle SPA routing and dynamic personalized WhatsApp OG previews automatically.

Vercel (`vercel.json`) is also supported out of the box.

## Folder Structure

```text
worker/             # Cloudflare Worker (dynamic OG tags & security headers)
public/             # Optimized OG image (89KB), icons, manifest, sitemap, _headers
src/
  components/       # NightSkyCanvas, EnvelopeCard, GreetingCard, SandboxedAdFrame, AdSlots, TopBar
  config/           # Site config and validated ad env flags
  hooks/            # useLanguage, useCountdown, useDocumentMeta
  i18n/             # Full English & Hindi copy
  pages/            # Landing, Open, Create, Share, About, Privacy, Terms, Contact, 404
  types/            # Shared TypeScript interfaces
  utils/            # name sanitizer, share helpers, audio synth, analytics
```
