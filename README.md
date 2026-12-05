# Klynstar Marketing — Catalog & Quote Website

Next.js (App Router) + TypeScript + Tailwind CSS v4. Mobile-first catalog for a janitorial-supplies distributor.
**Not a checkout store** — customers build a *Quote List* and send it via Viber, Messenger, email or the form.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Pages

| Route | What it is |
|---|---|
| `/` | Home — hero, categories, best sellers, who we serve, how to order, testimonials, CTA |
| `/products` | Catalog with search, category filter, sort (`?category=mops-handles` deep links work) |
| `/products/[id]` | Product detail — size/color/qty, Add to Quote, Request wholesale price |
| `/quote` | Quote List + contact form + Viber/Messenger/Email send |
| `/about` | Company story, values, service area |
| `/faq` | How to order (4 steps) + FAQ + terms |

Floating **Chat** button (Viber / Messenger / Call) appears on every page.

## ✏️ Change contact details

Everything lives in **`src/config/siteConfig.ts`** — phone numbers, email, Viber & Messenger links,
address, business hours, social links, form recipient, delivery terms, price-list file.
Lines marked `// TODO` are placeholders (address, Messenger page, domain, hours, founded year).

- **Viber link:** `viber://chat?number=%2B639XXXXXXXXX`
- **Messenger link:** `https://m.me/YourPageUsername`

## ✏️ Edit products

- Products: **`data/products.json`** — fields: `id` (URL slug, unique), `name`, `category`
  (must match an `id` in `data/categories.json`), `sizes[]`, `colors[]`, `unit`, `description`,
  `price` (a number like `125` → shows ₱125.00, or the text `"Price on request"`), `image`, `in_stock`, `featured` (shows on Home).
- Categories: **`data/categories.json`**
- FAQ: **`data/faq.json`** · Testimonials: **`data/testimonials.json`** (currently placeholders — replace with real ones)

**Product photos:** put images in `public/images/products/` and set `"image": "/images/products/heavy-duty-broom.jpg"`.
Square photos (~800×800, JPG/WebP) look best. Empty `image` shows the illustrated category placeholder.

**Price list PDF:** replace `public/klynstar-pricelist.pdf` (keep the same name, or update `catalogPdf` in siteConfig).

**Google Sheet later:** `src/lib/products.ts` is the only place that reads product data — swap the JSON import for a
`fetch()` of a published Sheet CSV and map rows to the same `Product` shape.

## Quote form

By default (no paid service) the form opens the customer's email app with the quote pre-filled to `formRecipientEmail`.
To receive submissions directly, create a free form at [Formspree](https://formspree.io) and paste its URL
into `formEndpoint` in `siteConfig.ts`.

## Design system

Tokens are in `src/app/globals.css` (`@theme`):

| Token | Hex | Use |
|---|---|---|
| `paper` | #FAF7F0 | page background |
| `cream` / `sand` | #F3ECDD / #E7DDC7 | section bands, chips, placeholders |
| `tan` | #CDBB98 | warm accents |
| `sage` | #9AA57D | highlights, badges |
| `moss` | #66734B | italic accents, icons, links |
| `forest` | #3C442C | primary buttons, headings, footer |

Fonts: **Fraunces** (display, italic accents) + **Manrope** (body). Utilities: `btn-primary`, `btn-secondary`, `btn-sage`,
`card`, `field`, `label`, `eyebrow`, `display-title`, `container-k`. All tap targets ≥ 44px.
Logo: `src/components/Logo.tsx` (also `public/logo.svg`, favicon `src/app/icon.svg`).

## SEO

Per-page titles/descriptions, Open Graph image (`src/app/opengraph-image.tsx`), `sitemap.xml`, `robots.txt`,
LocalBusiness (Store), Product and FAQPage JSON-LD. **Set `url` in siteConfig to your real domain** before launch.

## Deploy to Vercel (free)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo (framework auto-detects Next.js).
3. Click **Deploy**. Every push to `main` redeploys automatically.
4. Optional: **Settings → Domains** to add your own domain, then update `url` in `siteConfig.ts`.
