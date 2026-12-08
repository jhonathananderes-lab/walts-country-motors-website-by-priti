# Walt's Country Motors — React + Vite

The production website for Walt's Country Motors (Colchester, CT), migrated from
Next.js to a pure React + Vite + TypeScript single-page application. The design,
content, assets, animations and routes are unchanged.

Live reference: https://walts-auto-detailing.vercel.app/

## Stack

- React 19 + TypeScript
- Vite 7
- React Router DOM 7 (`BrowserRouter`)
- Tailwind CSS 4 via `@tailwindcss/vite` (same theme tokens as the original)
- GSAP + ScrollTrigger + Lenis (unchanged animation code)
- lucide-react icons
- Locally hosted Manrope and Instrument Serif fonts (previously `next/font`)

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173/.

```bash
npm run build     # typecheck + production build into dist/
npm run preview   # serve the production build locally
npm run typecheck
```

## Routes

All original URLs are preserved and served by React Router:

- `/`
- `/services` and all 13 `/services/<slug>` pages
- `/about`
- `/gallery`
- `/areas-we-serve`
- `/contact`
- `/booking`
- `/used-cars-for-sale`

`public/_redirects` (Netlify) and `vercel.json` (Vercel) provide the SPA
fallback so direct URL access and refresh work. Any other host must rewrite
unknown paths to `/index.html`.

## Forms and chat backend

The original Next.js route handlers (`/api/contact`, `/api/chat`) were server
code backed by Postgres, Resend and OpenAI, so they are intentionally **not**
shipped in this frontend bundle. The form and chat UI keep their exact markup,
validation and loading/error/success states, and call the same paths by default.

Configure real endpoints in `.env` when a backend or HighLevel workflow is ready:

```bash
VITE_CONTACT_ENDPOINT=https://your-backend.example/api/contact
VITE_CHAT_ENDPOINT=https://your-backend.example/api/chat
```

`VITE_CONTACT_ENDPOINT` must return `{ "ok": true, "reference": "..." }` on
success (or `{ "ok": false, "error": "...", "errors": {...} }`) to match the
original contract. `VITE_CHAT_ENDPOINT` must accept `{ messages: [...] }` and
stream plain text. Until an endpoint is configured, submission fails with the
real network/HTTP error — the UI never shows a fake success message.

## SEO note

The Next.js version rendered metadata and JSON-LD on the server. This SPA sets
titles, descriptions, canonical links, Open Graph/Twitter tags and JSON-LD on
the client after load. Search engines that execute JavaScript see the same tags,
but raw HTML crawlers and social preview bots may not. Prerendering (for example
`vite-plugin-prerender` or host-level prerender) can be added later if required.

## Migration notes

- `next/link` → a React Router `Link` shim that keeps the original `href` API
  (`src/lib/next-link.tsx`).
- `next/image` → a standard `<img>` shim (`src/lib/next-image.tsx`); local assets
  are served as-is from `public/`.
- `next/navigation` `usePathname` → React Router `useLocation`
  (`src/lib/next-navigation.ts`).
- `next/dynamic` → `React.lazy` + `Suspense`.
- `next/font/google` → local `@font-face` files in `public/fonts` with the same
  `--font-manrope` / `--font-instrument` variables.
- Server-only code (`src/app/api`, Drizzle/Postgres, retrieval) was removed from
  the frontend; no secrets or server dependencies remain.
