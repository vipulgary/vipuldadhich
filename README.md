# Vipul Dadhich — Serial Entrepreneur – Entire C-Suite – Experience as CEO, CTO, CIO

Executive portfolio for Vipul Dadhich, Dubai-based serial entrepreneur: 2× VC-funded ($1M each), 15+ years of engineering leadership, and 10 years in the USA. Gap analyzer, business continuity, solution-oriented thinker, low-latency delivery networks, and high-frequency execution — with 1,200+ delivered projects across Adobe Commerce (Magento), Shopify, BigCommerce, Salesforce, SAP, Oracle NetSuite, EDI, payments, trading systems, and AI.

**Live site:** [vipulgary.github.io/vipuldadhich](https://vipulgary.github.io/vipuldadhich/)

- [Case studies](https://vipulgary.github.io/vipuldadhich/case-studies/) — HP Parts Store, Salesforce Financial Services Cloud, NEJM, FedEx Cross Border, Oracle NetSuite Bridge, ANSI EDI, SheaMoisture (Unilever), JB Hi-Fi, Electronic Arts, and more
- [Projects undertaken](https://vipulgary.github.io/vipuldadhich/projects/) — Shopify, Hydrogen, BigCommerce, Magento, ERP, EDI, mobile, healthcare, media, and trading
- [Whitepapers](https://vipulgary.github.io/vipuldadhich/whitepapers/) — including [Automation Market Intelligence](https://vipulgary.github.io/vipuldadhich/whitepapers/automation-market-intelligence/)
- [LinkedIn](https://www.linkedin.com/in/vipul-dadhich-97142659/)

Site content lives in `src/lib/content.ts`, `src/lib/case-studies.ts`, `src/lib/projects.ts`, and `src/lib/whitepapers.ts`.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Static export (`output: "export"`) for GitHub Pages, Cloudflare Pages, Vercel, or any static host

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

### GitHub Pages

The live site is published at [https://vipulgary.github.io/vipuldadhich/](https://vipulgary.github.io/vipuldadhich/).

Pushes to `main` run `.github/workflows/pages.yml`, which builds with `GITHUB_PAGES=true` so assets load under `/vipuldadhich/`.

### Vercel

Connect this repository. Framework preset: Next.js. Build command: `npm run build`. Output is handled by the Next.js static export.

### Cloudflare Pages

- Build command: `npm run build`
- Output directory: `out`
- Node version: 20 or later

Point the custom domain `vipuldadhich.com` at the host after the first successful deploy.

## SEO

Every page has its own title, description, canonical URL, Open Graph and Twitter cards, and JSON-LD (`Person`, `WebSite`, `BreadcrumbList`, `Article`/`TechArticle`, `CollectionPage`). `sitemap.xml`, `robots.txt`, an RSS feed at `feed.xml`, and `llms.txt` are generated from the content files. URLs resolve to the GitHub Pages address when `GITHUB_PAGES=true` and to `https://vipuldadhich.com` otherwise (`src/lib/seo.ts`).
