# FloorCode Zimbabwe — marketing site

Next.js 16 (App Router, TypeScript, Tailwind v4). Every route is statically
prerendered. Implementation plan and open items live in [`../PLAN.md`](../PLAN.md).

```bash
npm run dev     # http://localhost:3000
npm run build
npm start
npm run lint
```

The site is **light mode only** by design — `globals.css` carries no
`prefers-color-scheme` override and sets `color-scheme: light`, so native
controls stay light for visitors whose OS is dark.

## Layout

```
src/
  app/
    (site)/       marketing pages — header, footer, floating CTAs
    (studio)/     mat designer — owns the full viewport, no site chrome
    api/          debug-sink: dev-only echo for the webhook + WhatsApp tracker
    layout.tsx    document shell, fonts, site-wide metadata
    actions.ts    the server action behind every form
  components/
    studio/       mat designer: Canvas, Toolbar, LeftPanel, Inspector, QuoteModal
  content/        all copy and data — edit here, not in the pages
  lib/            seo helpers, mail transport, config, undo/redo
public/
  images/         WebP, generated from development_resources/
  downloads/      catalogues and company profile (PDF)
```

The route groups exist so the designer can fill the viewport: `(site)/layout.tsx`
carries the chrome, `(studio)` has none.

## Editing content

Everything a non-developer would want to change is in `src/content/`:

| File | Contents |
|---|---|
| `site.ts` | Phone numbers, emails, hours, social links, service areas |
| `products.ts` | All 8 product pages — copy, types, FAQs, galleries, per-page SEO |
| `services.ts` | 10-line services catalogue and the consultancy offer |
| `projects.ts` | Project records and their images |
| `credentials.ts` | Awards, certifications, memberships |
| `downloads.ts` | Download manifest (see below) |
| `suppliers.ts` | Trade supply and vendor registration content |
| `blog.ts` | Blog posts |
| `mats.ts` | Mat designer catalogue and pricing (see below) |

### Publishing a download

Drop the PDF into `public/downloads/`, then set `file` and `size` on the matching
entry in `src/content/downloads.ts`. Entries without a `file` render as
"In production" with a request-by-email CTA, so the page never links to a
missing asset.

## Mat designer

`/mat-builder` is the marketing page; `/mat-builder/studio` is the tool itself.

Layers (uploaded logos, text, shapes), drag/resize/rotate with centre-snapping
and guides, undo/redo, templates, contrast warnings against the chosen carpet
colour, autosave to `localStorage`, and PNG proof export.

Pricing is transcribed into `src/content/mats.ts` from
`development_resources/information/FloorCode_Zimbabwe_Product_Price_Master_2026_Updated.xlsx`:

| SKU | Material | Rate |
|---|---|---|
| `MAT-BP920-BR` | Berberpoint 920 — branded | US$125/m² |
| `MAT-CF-BR` | Cushion Fall — branded | US$185/m² |
| `MAT-PLAIN` | Plain custom mat, no logo | US$100/m² |

`area = width × depth`, `price = area × rate`, in USD with no VAT (FloorCode is
not VAT registered). Designs over 6 m² are flagged as needing manual approval,
per the workbook's control notes. **When rates change, `mats.ts` is the only
file to edit** — the studio, the rate card and the quote summary all read from
it.

## Environment

Full payload shapes are documented in [`.env.example`](.env.example).

| Variable | Purpose |
|---|---|
| `FORM_WEBHOOK_URL` | Every form submission POSTs here as JSON, including the mat designer's rendered preview |
| `FORM_WEBHOOK_TOKEN` | Optional; sent as `Authorization: Bearer <token>` |
| `NEXT_PUBLIC_WHATSAPP_TRACKING_URL` | Pinged when any WhatsApp button is clicked, before the chat opens |
| `RESEND_API_KEY` | Enables real email delivery for form submissions |
| `MAIL_FROM` | Sender identity, e.g. `FloorCode Website <web@floorcodezim.com>` |

Email and webhook are independent destinations — use either or both. A
submission only fails if every configured destination fails. Without
`RESEND_API_KEY`, submissions are logged to the server console, so forms stay
fully testable in development. Enquiries route to `info@floorcodezim.com`;
quotes and callbacks to `sales@floorcodezim.com`.

WhatsApp tracking is fire-and-forget via `navigator.sendBeacon`: it never delays
the click, and if the endpoint is unset or unreachable WhatsApp still opens.
Every WhatsApp entry point routes through `components/WhatsAppLink.tsx`, so a
new button can't miss tracking.

To see exactly what either integration sends, point both variables at
`http://localhost:3000/api/debug-sink` and watch the dev server console.

## Brand notes

The brand kit specifies four colours (`#FFFFFF`, `#FF3131`, `#C7C7C7`,
`#000000`); `globals.css` derives full tonal ramps from them. Two points worth
knowing before changing colours:

- **`--accent` (`#FF3131`)** is the brand red. It's used for the wordmark,
  rules, icons and display numerals — everything held to the 3:1 non-text
  contrast threshold.
- **`--accent-text` / `--accent-fill` (`#D81212`)** carry small copy and button
  labels, where 4.5:1 is required. Brand red is only 3.7:1 on white and against
  white labels, so it can't legally do that job.

Headers use Questrial per the brand kit. Century Gothic isn't web-licensable, so
body copy uses Jost — like Century Gothic, a geometric Futura derivative.

The logo lives at `public/images/brand/floorcode-logo.svg`, with an
`-inverse.svg` for dark surfaces. Both are derived from the supplied vector: the
opaque white backing is stripped so it sits on any surface, and because the `fc`
mark is an embedded raster painted through a mask, the inverse repaints it with
a filled rect rather than by recolouring paths. Brand red is untouched in both.
