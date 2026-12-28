# WishGlow — Happy New Year 2027 ✨

A fast, mobile-first, viral **Happy New Year 2027** personalized greeting web app designed for **zero-friction WhatsApp sharing** across English and Hindi speaking audiences.

**Tap → Enjoy → Share → Repeat.**

## Features

- **Zero backend / zero login:** Sender names travel safely inside URL query parameters (`?from=Arvind`).
- **Dynamic WhatsApp previews at the edge:** Cloudflare Pages middleware (`functions/_middleware.ts`) injects personalized `og:title` and `og:description` tags before WhatsApp crawls the link.
- **Midnight Aurora Gold UI:** Glassmorphism, flowing aurora sky, adaptive 60fps canvas snow + distant fireworks, and `prefers-reduced-motion` support.
- **Bilingual (`EN | हिंदी`):** One-tap switcher with automatic Hindi browser detection and crisp `Noto Sans Devanagari` typography.
- **0 KB festive audio:** Synthesized Web Audio API chimes triggered only on user gesture.
- **Multi-route architecture:**
  - `/` — Hero landing screen + live countdown + pulsing heart CTA (no ads)
  - `/open` — 3D envelope opening → greeting card → 5s fireworks & confetti → continue + optional native ad slot
  - `/create` — Single-field link generator + live URL preview + optional dismissible banner slot
  - `/share` — WhatsApp preview card + one-tap WhatsApp share + WebView-safe copy link + native share
  - `/about`, `/privacy`, `/terms`, `/contact`, `*` (404) & React `ErrorBoundary`
- **Family-safe & ad-ready:** Zero ads during emotional moments. Safe-by-default affiliate fallback controlled via env flags (`VITE_ENABLE_ADS`).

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

## Free Deployment (Recommended: Cloudflare Pages)

1. Connect this GitHub repository (`arvindthetech/happy-new-year-2027`) in **Cloudflare Pages**.
2. Build command: `npm run build`
3. Build output directory: `dist`
4. Set environment variables from `.env.example` (e.g., `VITE_SITE_URL`, `VITE_CONTACT_EMAIL`, `VITE_GA_MEASUREMENT_ID`).
5. `functions/_middleware.ts` is detected automatically for dynamic personalized WhatsApp OG previews.

Vercel (`vercel.json`) and Netlify (`public/_redirects`) are also ready out of the box.

## Folder Structure

```text
functions/          # Cloudflare Pages Edge Middleware (dynamic OG tags)
public/             # Optimized OG image (89KB), icons, manifest, sitemap, headers
src/
  components/       # NightSkyCanvas, EnvelopeCard, GreetingCard, AdSlots, TopBar
  config/           # Site config, env flags, and curated fallback items
  hooks/            # useLanguage, useCountdown, useDocumentMeta
  i18n/             # Full English & Hindi copy
  pages/            # Landing, Open, Create, Share, About, Privacy, Terms, Contact, 404
  types/            # Shared TypeScript interfaces
  utils/            # name sanitizer, share helpers, audio synth, analytics
```
