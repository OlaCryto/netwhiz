# CLAUDE.md

Guidance for working in this repository.

## What this is

The personal portfolio site for **Olayinka Aransiola Nifemi** (GitHub: `OlaCryto`),
a solo product/brand/engineering studio branded **netwhiz**. Live at
**https://netwhiz.work**.

It started as hand-written HTML/CSS and was ported to Next.js with the original
design system preserved verbatim. **Do not redesign** — the look in
`app/globals.css` is intentional and the owner is attached to it.

## Stack & architecture

- **Next.js (App Router) + TypeScript**, built as a **fully static export**
  (`output: "export"` in `next.config.mjs`) → outputs to `out/`.
- **No server runtime.** No API routes, no SSR, no ISR. Everything is static.
  Because of this, `next.config.mjs` redirects/rewrites do **not** apply at
  runtime — Cloudflare handles redirects via `public/_redirects` instead.
- **Images:** `next/image` with `images.unoptimized: true` (required for static
  export). Images are lazy-loaded with explicit dimensions (no layout shift) but
  are **not** server-resized — there is no image optimization server.
- **Fonts:** Plus Jakarta Sans via `next/font/google`, exposed as the
  `--font-jakarta` CSS variable that `--font` in `globals.css` consumes.
- **Theme:** dark/light via a `data-theme` attribute on `<html>`. A no-flash
  inline script in `app/layout.tsx` sets it before paint; `components/ThemeToggle.tsx`
  (a client component) toggles and persists it to `localStorage`.

## Layout

| Path | Purpose |
|---|---|
| `app/layout.tsx` | Root layout: font, metadata, no-flash theme script |
| `app/page.tsx` | The single portfolio page (server component) |
| `app/globals.css` | The full design system — tokens, theme, all styles |
| `components/` | `icons.tsx` (SVGs), `ThemeToggle.tsx` |
| `lib/content.ts` | Services, pricing tiers, FAQ copy (data-driven sections) |
| `public/assets/` | Project screenshots |
| `public/concept/` | The standalone interactive Cravely prototype, served at `/concept` |
| `public/_redirects` | Cloudflare redirects (e.g. `/portfolio` → `/`) |

Content edits for the repeated sections go in `lib/content.ts`, not the JSX.
The two case studies (Cravely, Cre8) are bespoke JSX in `app/page.tsx`.

## Commands

```bash
npm run dev      # local dev at http://localhost:3000
npm run build    # static export to ./out
npm run deploy   # build + manual deploy to Cloudflare Pages (needs wrangler auth)
```

## Deployment

- Host: **Cloudflare Pages**, project name **`netwhiz`** (`netwhiz.pages.dev`).
- **Auto-deploy:** every push to `main` runs `.github/workflows/deploy.yml`,
  which builds and runs `wrangler pages deploy out`. No manual step needed —
  just `git push`.
- CI auth uses repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- Custom domain `netwhiz.work` is a proxied apex CNAME → `netwhiz.pages.dev`
  in the same Cloudflare account (which is also the registrar).

## Conventions

- Keep the design intact; preserve the typographic detail (em dashes, non-breaking
  hyphens `‑`, curly quotes) already used in the copy.
- Reference files clickably and prefer the existing CSS tokens/utility classes
  over new ad-hoc styles.
