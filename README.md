# netwhiz — portfolio

Personal portfolio of **Olayinka Aransiola Nifemi** — a solo product, brand, and
engineering studio. Live at **[netwhiz.work](https://netwhiz.work)**.

## Stack

- **Next.js** (App Router) with a fully static export
- **TypeScript**
- Hand-written CSS design system with a dark/light theme (`app/globals.css`)
- Deployed to **Cloudflare Pages**, auto-deployed from `main` via GitHub Actions

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # static export to ./out
```

## Structure

| Path | What |
|---|---|
| `app/` | Layout, page, and the global stylesheet |
| `components/` | Icons + theme toggle |
| `lib/content.ts` | Services, pricing, and FAQ content |
| `public/` | Images and the interactive Cravely prototype (`/concept`) |
| `.github/workflows/deploy.yml` | Build + deploy to Cloudflare on every push |
