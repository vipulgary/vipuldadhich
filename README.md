# Vipul Dadhich — Serial Entrepreneur – C-Suite – Experience as CEO, CTO, CIO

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

## Community page

`/community/` is a curated map of AI and blockchain engineering communities. It is self-contained: data in `src/lib/community.ts`, components in `src/components/community/`, route in `src/app/community/`.

- Add or change entries only in `src/lib/community.ts`. Link only to official sources, and do not add member counts.
- The community project section reads from `communityProject` in the same file. Mark a stage `Working today` only once it is, and update its `updated` date when you edit it.
- Leave `status` unset unless it is true (`following`, `member` or `host`); the badge renders only when it is set.
- After re-checking every link, update `lastVerified` and `lastVerifiedLabel`. The hero, JSON-LD `dateModified`, the sitemap `lastmod` and `llms.txt` all read from them.

## Blog

Posts live in `src/lib/blog.ts`; `/blog/`, the sitemap, RSS feed `llms.txt` and `llms-full.txt` are generated from it. Use invented names, tickets and projects in examples, never real ones.

## Contact form

`/contact/` posts to [FormSubmit](https://formsubmit.co), which emails each message to `site.email`. The first submission sends an activation link to that address; nothing is delivered until it is clicked. After activation, FormSubmit offers a random alias that can replace the address in `src/lib/contact.ts`.

## SEO

Every page has its own title, description, canonical URL, Open Graph and Twitter cards, and JSON-LD (`Person`, `WebSite`, `ProfilePage`, `BreadcrumbList`, `Article`/`TechArticle`, `CollectionPage` with `ItemList`). Page metadata is built by `pageMetadata()` in `src/lib/seo.ts`. `sitemap.xml`, `robots.txt`, an RSS feed at `feed.xml`, and `llms.txt` are generated from the content files. URLs resolve to the GitHub Pages address when `GITHUB_PAGES=true` and to `https://vipuldadhich.com` otherwise (`src/lib/seo.ts`).

- Each case study and whitepaper needs a `metaTitle` (at most 44 characters; " | Vipul Dadhich" is appended) and a `metaDescription` (at most 160 characters).
- Sitemap `lastmod` uses each item's `published` date. Update `projectsUpdated` in `src/lib/projects.ts` when projects change and `site.updated` in `src/lib/content.ts` when profile copy changes.
- Search engine verification: set the GitHub repository variables `GOOGLE_SITE_VERIFICATION` (the `content` value of Google's meta tag) and `BING_SITE_VERIFICATION` (the `msvalidate.01` value), then re-run the Pages workflow. Alternatively, put the verification HTML file from Google or Bing in `public/`.
- Bing, Yandex, Naver, Seznam and Yep: every Pages deploy submits the sitemap URLs through IndexNow (`scripts/indexnow.mjs`, key file in `public/`).
- Google does not use IndexNow; submit `sitemap.xml` in Google Search Console.
- Crawlers read `robots.txt` only at the root of a host. The `vipulgary/vipulgary.github.io` repository serves the root one, which points to this site's sitemap. It is not needed once a custom domain is in use.
