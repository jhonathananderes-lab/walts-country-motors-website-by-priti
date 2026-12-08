# Migration report — Next.js → React + Vite

Date: 2026-12-09
Project: Walt's Country Motors website

## Locations

- Original project (untouched): `C:\Users\SAM\OneDrive\Desktop\walts-country-motors-website-by-amit-main\walts-country-motors-website-by-amit-main`
- Local backup (excludes `node_modules`, `.next`, `test-results`): `C:\Users\SAM\OneDrive\Desktop\walts-country-motors-next-backup-2026-12-09`
- Migrated app: `C:\Users\SAM\OneDrive\Desktop\walts-country-motors-react-vite`
- Dev server: http://localhost:5173/
- Local production preview: http://localhost:4173/
- Live site: NOT deployed or modified by this migration.

## Stack changes

Removed: `next`, `eslint-config-next`, server/database packages (`drizzle-orm`, `drizzle-kit`, `pg`, `@types/pg`, `dotenv`), `vitest`, `@tailwindcss/postcss` (replaced by the Vite plugin).

Added: `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `react-router-dom`.

Kept: React 19, TypeScript 5.9, Tailwind 4.1.17, GSAP 3.13, Lenis 1.3, lucide-react 0.544.

## Structure

```
index.html
vite.config.ts
tsconfig.json
package.json / package-lock.json
public/            (images, videos, logo, fonts, favicon, robots.txt, sitemap.xml, _redirects)
src/
  App.tsx, main.tsx
  animations/      (unchanged GSAP + ScrollTrigger)
  components/      (all original components, imports retargeted)
  data/            (unchanged business, services, gallery, testimonials, navigation)
  layouts/RootLayout.tsx
  lib/             (next-link / next-image / next-navigation shims, seo, validation, utils)
  pages/           (Home, Services, ServicePage, About, Gallery, AreasWeServe, Contact, Booking, UsedCars, NotFound)
  styles/          (globals.css + fonts.css)
  types/
```

## Framework replacements

| Next.js | React + Vite |
| --- | --- |
| `next/link` | React Router `Link` shim keeping the `href` API (`src/lib/next-link.tsx`) |
| `next/image` (+ `getImageProps`) | `<img>` shim with `fill`/`width`/`height`/`priority` (`src/lib/next-image.tsx`) |
| `next/navigation` `usePathname` | `useLocation().pathname` (`src/lib/next-navigation.ts`) |
| `next/dynamic` | `React.lazy` + `Suspense` |
| `next/font/google` | local `@font-face` (Manrope variable + Instrument Serif roman/italic) |
| App Router pages | `src/pages/*` + `BrowserRouter` routes |
| `export const metadata` | `Meta` component applying title/description/canonical/OG/Twitter |
| `app/sitemap.ts` / `robots.ts` | static `public/sitemap.xml` / `public/robots.txt` |
| dynamic service page folders | single `/services/:slug` route validated against `services` data |
| server API routes | not shipped; configurable `VITE_CONTACT_ENDPOINT` / `VITE_CHAT_ENDPOINT` |

All 21 original URLs are registered, including the 13 service pages. Direct access, refresh, back/forward were tested. `public/_redirects` (Netlify) and `vercel.json` provide SPA fallback.

## Build and checks

- `npm install` — pass (lockfile committed).
- `npx tsc --noEmit` — pass.
- `npm run build` — pass, `dist/` generated (CSS 50.64 kB, app JS 495.95 kB, chat chunk 5.19 kB).
- `npm run preview` — pass, all routes return the app, static assets and fonts return 200 with correct MIME types.
- Console errors during route audit — none.
- Broken images — none.
- Horizontal overflow — none at 375 and 1440; visual checks at 375/430/768/1024/1440/1920.

## Functional checks

- Navbar: desktop unchanged; mobile/tablet row = Facebook → Instagram → Phone → Hamburger, 44×44 targets, 12px gaps, Instagram disabled intentionally (no verified URL).
- Mobile menu: opens, closes on Escape, focus/scroll lock preserved.
- About hero video: autoplay/mute/visibility behaviour preserved.
- Home hero video: hover/pause/mute controls preserved.
- Contact form: validation triggers 3 field errors on empty submit; valid submit against the missing backend shows the real error, never a fake success.
- Chatbot: opens and sends streaming requests to the configured endpoint.
- Animations: GSAP/ScrollTrigger/Lenis initialise and clean up on route change; reduced-motion mode keeps content visible and disables smooth scrolling.

## Visual comparison

Screenshots captured from the migrated app and the live site at 1440 and 375 (plus 430/768/1024/1920 locally). Layout, typography, colour, nav, hero, buttons, footer and page composition match; the only frame-level difference is video playback position/timing. Full-page captures match section-for-section.

## Unresolved limitations

1. Contact and chat need a real backend (the original Postgres/Resend/OpenAI route handlers are server-only). Set `VITE_CONTACT_ENDPOINT` and `VITE_CHAT_ENDPOINT`; no endpoint or credential is invented.
2. SEO is now client-rendered. Titles, descriptions, canonical, OG/Twitter tags and JSON-LD are set after load and visible to JS-executing crawlers, but raw-HTML crawlers and some social previews may not see them. Prerendering can be added later.
3. Instagram remains a disabled icon because no verified URL exists in the business data.
4. Static hosts return HTTP 200 for unknown paths and render the 404 page client-side; Vercel/Netlify fallback config is included.
5. Production security headers from `next.config.ts` (CSP etc.) are not reproduced; add host-level headers before deployment if required.

## Not done (awaiting approval)

No GitHub push, no deployment, no GHL connection, no change to the live site.
