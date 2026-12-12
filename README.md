# Jea Karya Group — Indonesian Agricultural Commodities Export Website

A multilingual, SEO-oriented Next.js App Router website for an Indonesia-based agricultural commodities exporter, currently focused on coconut derivatives and oil palm sticks (lidi sawit).

## Stack
- Next.js 15 App Router + TypeScript
- Tailwind CSS v4 (with a custom responsive design system in `app/globals.css`)
- Static route generation for English (`/en`), Simplified Chinese (`/zh`) and Arabic (`/ar`)
- Next Image for optimized WebP assets
- JSON-LD for Organization, Product and Article pages
- Dynamic sitemap and robots.txt

## Run locally
```bash
pnpm install
pnpm dev
```
Open http://localhost:3000 (redirects to `/en`).

## Production build
```bash
pnpm build
pnpm start
```

## Before publishing
1. Confirm the final public domain and update `metadataBase` in `app/layout.tsx`, plus sitemap/robots URLs.
2. Confirm company registration details, exact Jakarta business address, product specifications, certifications, export capacity, MOQ, lead times and packing options. The current site deliberately does not invent these claims.
3. Add verified product-grade data, downloadable specification sheets and real facility/production photos where available.
4. Review Chinese and Arabic copy with a professional native-language reviewer. Navigation and key marketing sections are localized; detailed product and article body copy currently uses English source text in places.
5. Add consent/privacy policy and any market-specific legal notices required for your operation.

## Product catalogue and editorial content
- 8 product pages, including Oil Palm Sticks (Lidi Sawit).
- 11 educational articles, including three dedicated palm-sticks articles covering processing, buyer specifications and supply continuity.
- Palm-stick specifications are intentionally inquiry-led; no unverified monthly tonnage, MOQ, moisture limit or certification claims are published.

## Contact details configured
- WhatsApp: +62 815-2607-2622
- Email: jea.karya@gmail.com
- Location: Jakarta, Indonesia

## Content editing
Products and articles are centralized in `lib/content.ts`. Uploaded WebP assets and the generated illustrative palm-sticks visual are in `public/images/`. Replace generated visuals with verified product photography when available.

## International languages

Locale routes: `/en`, `/hi`, `/ur`, `/bn`, `/ne`, `/vi`, `/zh`, `/fil`, `/ja`, `/id`, and `/ar`. Urdu and Arabic use right-to-left layout. The current translated interface includes navigation, key homepage sections, contact prompts and metadata; product and long-form article bodies still use English where a verified translation has not yet been supplied.

The custom JEA monogram is an original in-project SVG mark at `components/BrandMark.tsx`.

### Language and target markets

| Language | Target market |
|---|---|
| English | India, Pakistan, Nepal, Singapore, Philippines |
| Hindi | India |
| Urdu | Pakistan |
| Bengali | Bangladesh |
| Nepali | Nepal |
| Vietnamese | Vietnam |
| Simplified Chinese | China, Singapore |
| Filipino | Philippines |
| Japanese | Japan |
| Bahasa Indonesia | Indonesia |
| Arabic (retained from the earlier brief) | Middle East markets |
