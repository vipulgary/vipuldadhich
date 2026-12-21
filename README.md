# Vipul Dadhich — Personal CTO Portfolio

Executive portfolio for Vipul Dadhich, Dubai-based Fintech & Crypto CTO, founder-operator, and AI & quant systems architect.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Static export (`output: "export"`) for Cloudflare Pages, Vercel, or any static host

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run typecheck
npm run build
```

The static site is written to `out/`. Preview it with:

```bash
npm run preview
```

## Deploy

### Vercel

Connect this repository. Framework preset: Next.js. Build command: `npm run build`. Output is handled by the Next.js static export.

### Cloudflare Pages

- Build command: `npm run build`
- Output directory: `out`
- Node version: 20 or later

Point the custom domain `vipuldadhich.com` at the host after the first successful deploy.

## SEO

The site includes title, description, Open Graph, Twitter cards, canonical URL, `robots.txt`, `sitemap.xml`, and JSON-LD `Person` structured data for `https://vipuldadhich.com`.
