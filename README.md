# Click the Vow Signature

A reusable, bilingual wedding invitation template for the Click the Vow
Signature collection, featuring personalized wedding colors, wedding details,
entourage, and gift registry.

The initial demonstration is Thinzar and Hein's original wedding, held on
**October 31, 2026**, at **Casa Real at Ruby Hill Winery**, Pleasanton, California.
This is a separate invitation project. It does not change the studio website,
the original wedding repository, or either existing deployment.

- Original invitation: https://thinzarandhein.com
- Original source: https://github.com/hsu01/Weddinginvitation
- Source commit: `116499a9f04a687925da994ffc794f49537a433f`
- Studio: https://click-the-vow.vercel.app/
- Intended new demo address: https://click-the-vow-signature.vercel.app/

The intended address is configuration, not confirmation of a deployment. See
`IMPLEMENTATION_REPORT.md` for the actual delivery and test status.

## How to Create a New Signature Customer Website

1. Create a repository from this GitHub template, named
   `ctv-signature-bride-groom`. Clone that new repository.
2. Send [the customer information form](templates/CUSTOMER_INFORMATION_FORM.md).
3. Run `npm ci`, then `npm run customer:prepare`. The command backs up the active
   configuration and copies the three customer examples into `src/config/`.
   It does not delete photos. It refuses to overwrite an existing backup.
4. Fill in `wedding.config.ts`, `theme.config.ts`, and `site.config.ts`.
5. Replace the original photographs with the customer's approved photos. Remove
   every unused original sample photo, including `public/og-image.jpg`, and
   remove `public/images/gifts/sample-qr.svg`. Do not merely hide old images.
6. Supply the customer's approved gift destinations and QR images or remove
   individual gift methods. Review both languages and proper-name spellings.
7. Set `siteConfig.demoMode` to `false`, complete `metadata.customer`, and choose
   whether attribution and search indexing should be enabled.
8. Run `npm run validate`, `npm run typecheck`, `npm test`, and `npm run build`.
   Preview with `npm run dev`; review mobile layouts and both languages.
9. Import the new customer repository into a **new Vercel project**. Use the
   project root, `npm run build`, and output `dist`.
10. Send the preview to the customer, refine it, and deliver their final link.

Customers need no GitHub account. You manage the repository and deployment.
Use [the setup checklist](templates/CUSTOMER_SETUP_CHECKLIST.md) for each order.

## Included package scope

- One-page invitation with original photographic cover and invitation wording
- Names, wedding date, photograph, countdown, venue, directions, and dress code
- Wedding-day timeline and flexible entourage groups, with optional portraits
- English/Burmese toggle, persisted on the guest's device
- Configurable wedding palette and dress swatches
- Optional registry links, Venmo, Zelle, gift QR images, and copyable handles
- Optional closing photograph and configurable studio attribution
- One independently deployable link

Signature does **not** include RSVP, guest tracking, Google Sheets, Google Apps
Script, Our Story, an interactive gallery, multi-day events, background music,
snow, or a backend. These implementations and their unused assets are absent.

## Technology and installation

React 18, TypeScript, Vite 6, Tailwind CSS 4, `motion`, and `lucide-react` follow
the original stack. Vite and Tailwind received compatible security updates.
`qrcode` and Playwright are development tools, not browser runtime dependencies.
Use Node.js 22 LTS or newer supported Node.js and npm.

```sh
npm ci
npm run dev
```

The dev server prints `http://127.0.0.1:5174/`. Production commands:

```sh
npm run validate
npm run typecheck
npm test
npm run test:customer-build
npm run build
npm run preview
```

`npm run build` validates the configuration and assets, checks all TypeScript
including customer examples, and builds `dist/`. No lint tool is configured.

For automated Chromium tests:

```sh
npx playwright install chromium --only-shell
npm run test:browser
```

Playwright starts its own server on port 5174; stop an existing development
server before running it. Tests cover 320, 375, 390, 430, 768, 1024, and 1440px,
in English and Burmese. A successful Chromium run does not certify real iPhone
Safari or Android hardware; inspect those browsers before a customer launch.

## Project structure

```text
src/
  components/       Original wedding sections, adapted to configuration
  config/           wedding.config.ts, theme.config.ts, site.config.ts
  context/          Invitation configuration and language state
  hooks/            Live countdown
  i18n/             Reusable English and Burmese interface wording
  types/            Strongly typed wedding, site, theme, photo and gift models
  utils/            Validation, demo safety, metadata, optional sections, theme
  styles/           Original font families, theme variables, responsive rules
public/
  images/wedding/   Five optimized original wedding/venue photos
  images/gifts/     Non-payment sample QR (generated in demo mode)
  og-image.jpg      Original hero photo cropped for social previews
  favicon.svg
templates/          Customer examples, questionnaire, checklist, asset manifest
scripts/            Validation and customer preparation
tests/              Configuration, privacy, countdown and browser tests
```

## Edit wedding information

`src/config/wedding.config.ts` holds all wedding-specific wording and details.
Each `Localized` value has `en` and `my`. `Person` supports full and display names,
optional role and portrait. `Photo` has `src`, bilingual `alt`, `position`, `width`,
and `height`.

- `date`: the actual wedding day, `YYYY-MM-DD`.
- `timezone`: venue's IANA time zone, such as `America/Los_Angeles` or
  `Asia/Yangon`.
- `startTime`, `endTime`: ISO timestamps **with the correct UTC offset**. Include
  daylight saving time where applicable. Validation checks that the start falls
  on the configured wedding day in the configured time zone.
- `dateLabel`, `timeLabel`: reviewed human-readable labels in both languages.
- `venue`: name, address, public HTTPS maps URL, description, optional photo, and
  variable-length guest instruction cards. No paid Maps API is used.
- `timeline`: one wedding day's time, title, description, optional icon, and tone
  key. Supported icons: GlassWater, Heart, Wine, Sparkles, Mic, Music2, Cake.
- `entourage`: any number of groups; any number of people per group. No portrait
  is required. Each person can have a distinct role and an optional photo.
- `sections`: boolean settings for countdown, dress code, timeline, entourage,
  gifts, and closing. Disabled sections are not rendered. Their navigation links
  are removed. Empty timeline/entourage/gift sections are omitted automatically.

Customer examples in `templates/*.customer.example.ts` match the real types.
They are included in TypeScript checks. Use `customer:prepare` to fix their type
import paths automatically when copying into `src/config/`.

## English and Burmese

The full interface is in `src/i18n/en.ts` and `src/i18n/my.ts`. Customer wording
belongs in wedding configuration, not components. English is the default; change
`siteConfig.defaultLanguage` to `my` when appropriate. Language switching updates
the HTML `lang` attribute immediately and stores the choice in localStorage.
If browser storage is blocked, switching still works for the current visit.

Unicode Burmese uses Noto Sans Myanmar and Noto Serif Myanmar. The original
Bodoni Moda, Cormorant Garamond, Inter, and Playfair Display families are retained
for English. Fonts come from Google Fonts, with local system fallbacks. There
is no analytics or tracking integration.

No Burmese spellings of personal names were provided in the source. Those `my`
fields are intentionally empty and fall back to the supplied English names.
Proper venue names and addresses also retain their original spelling. Other
required customer wording needs reviewed Burmese before validation will pass.
Review newly supplied Burmese prose with the couple before publishing.

## Theme colors

Edit `src/config/theme.config.ts`. It initializes from the original warm neutral
palette, including `#2D1F1B`, `#B8967D`, and `#8B4545`. CSS custom properties
control primary, secondary, accent, main/alternate backgrounds, text, secondary
and muted text, borders, buttons, button text, and decorative elements.
`timelineTones` preserves the original per-event gradient colors. To recolor a
customer invitation completely, update those tone pairs as well.
Dress-code swatches are wedding content in `wedding.config.ts`.

Photographs and the favicon cannot automatically recolor. Replace them when
needed. Validation requires main, secondary, muted text, and button color pairs to reach at least 4.5:1 contrast. Review contrast over photographs and timeline gradients visually as well.

## Photos and asset replacement

The active sample reuses only these original assets, compressed to WebP without
adding stock or generated photography:

| Original file | New path | Use |
| --- | --- | --- |
| `Hein_Soe___Thinzar-94.jpg` | `/images/wedding/hero.webp` | Main cover; also cropped for OG preview |
| `casa-real-1.jpg` | `/images/wedding/couple.webp` | Original date section venue image |
| `Hein_Soe___Thinzar-150.jpg` | `/images/wedding/venue.webp` | Original venue section wedding portrait |
| `Hein_Soe___Thinzar-100.jpg` | `/images/wedding/registry.webp` | Original registry card photo |
| `Hein_Soe___Thinzar-24.jpg` | `/images/wedding/closing.webp` | Original closing background |

The original date and venue layouts intentionally use these source photographs.
The sample has no entourage photographs; none were available. No reusable floral
illustration was found in the included source sections, so none was invented.

Only the hero is required. Couple, venue, entourage, registry, and closing photos
are optional. Put customer images in `public/images/`, enter their actual pixel
dimensions and meaningful alt text, and use CSS `object-position` wording such
as `50% 35%`. Prioritize the hero; below-fold image elements lazy-load.
The closing background loads as a CSS background when its section renders.

`templates/SAMPLE_ASSETS.json` records original sample-photo hashes. In customer
mode validation rejects original photo bytes anywhere in `public/`, including
renamed copies, the sample social preview, and the sample QR file. Replacing an
image at the same path with new image bytes is allowed. This check is a useful
guard, not a perceptual-photo detector: manually review all public assets too.
Never copy the original active payment QR images into this project.

## Gifts and demo safety

`siteConfig.demoMode` is the single commercial-demo switch.

When true, the discreet bar shows Sample Invitation, Back to Packages, and
Choose Signature. The registry explains that it is a demonstration. Demo gift
rendering ignores configured account values, outbound registry/payment links,
and custom QR paths. It renders only non-payment sample QR codes generated from
`metadata.demo.canonicalUrl`. They open the invitation, not a payment provider.

When false, the bar and demo notices disappear, actual wedding dates apply, and
the configured customer gift methods are used. A method is omitted if it has
no account, URL, or QR. Remove any unwanted method from the array. A method may
have a registry/payment HTTPS URL, approved public handle, QR image, or any
combination. Raw card/bank account numbers, passwords, and payment processing
are not needed. Handles are selectable and optionally copyable; copy failures
show a localized message. Confirm all real QR destinations with the customer.

Demo mode protects the rendered gift experience, not private strings deliberately
placed in a public JavaScript bundle. Do not enter real customer payment details
in a repository intended for the public demonstration. The supplied sample has
no original active accounts, phone numbers, payment QR images, or endpoints.

## Countdown modes

The default uses the historical wedding date and shows a localized celebratory
message after it passes. It never silently rolls the year forward or shows
negative numbers. For a countdown demonstration, set
`siteConfig.demoCountdown.enabled = true` and choose a future `targetISO` with an
explicit time-zone offset. A notice labels it as a sample and the real wedding
date remains unchanged. Customer mode always ignores the demo countdown.

## Metadata and privacy

`site.config.ts` has separate `metadata.demo` and `metadata.customer` settings:
title, description, canonical URL, OG image, favicon, and `noindex`.
The Vite build writes title, description, Open Graph, Twitter card, canonical,
favicon, robots and theme color into the **initial HTML**, so messaging crawlers
need not run JavaScript. Set the exact deployed canonical URL before building.
Use a local public path for the sharing image. Refresh messaging caches after
changing a social preview.

`noindex` is a search-engine request. It is not access control and does not make
a public invitation private. Public photos and gift details can be viewed by
anyone with access to the URL. No guest records, credentials, private contacts,
original RSVP endpoints, or response integrations are included. `.env*` and
`.vercel/` are ignored and are not needed for this static site.

The source photographs are retained at your request. Confirm the couple's
permission for commercial sample use. This project does not establish that
permission independently.

## Validation and troubleshooting

`npm run validate` checks required names, bilingual copy, dates/time zone,
metadata links, local photo paths and dimensions, gift links, theme colors,
placeholders, and original assets in customer mode. It intentionally fails
before a customer template is completely filled in.

- Missing asset: paths start at `public/`; `/images/hero.webp` means
  `public/images/hero.webp`, not `src/images/hero.webp`.
- Missing Burmese: fill the `my` value for prose. Personal names may retain
  English until the correct spelling is supplied.
- Countdown already ended: expected for the historical sample; enable labeled
  demo countdown to demonstrate the timer.
- Old language after changing the default: clear this site's localStorage or
  choose EN/မြန်မာ; persisted guest preferences take priority.
- Font download unavailable: system font fallbacks apply. Test Burmese on the
  intended guest devices.
- Sample assets remain: replace/delete every listed sample photograph, unused
  copies, the original OG image, and sample QR from `public/`.
- Browser tests cannot bind port 5174: stop the dev server and retry.
- Customer backup already exists: review and rename/remove the ignored
  `customer-configuration-backup/` directory before re-running preparation.

## Create and publish the independent GitHub repository

No GitHub authentication was available during implementation. The local project
has a new Git history and no original remote. With GitHub CLI installed and
signed in, run from this project's root:

```sh
gh auth login
git add .
git commit -m "Build reusable Click the Vow Signature invitation"
gh repo create hsu01/click-the-vow-signature --public --source=. --remote=origin --push --description "A reusable, bilingual wedding invitation template for the Click the Vow Signature collection, featuring personalized wedding colors, wedding details, entourage, and gift registry."
gh repo edit hsu01/click-the-vow-signature --template
```

If an initial commit already exists, skip the `git add`/`git commit` steps when
there are no changes. If using GitHub's website, create an empty repository named
`click-the-vow-signature`, then:

```sh
git remote add origin https://github.com/hsu01/click-the-vow-signature.git
git push -u origin main
```

Enable Settings → Template repository on GitHub. For an order:

```sh
gh repo create hsu01/ctv-signature-emma-james --private --template hsu01/click-the-vow-signature --clone
```

The template may be public; choose customer repository visibility with care.

## Deploy to Vercel and connect a custom domain

No authenticated Vercel deployment was available during implementation.

1. In Vercel, Add New Project and import **the new Signature repository**.
2. Create a new project named `click-the-vow-signature`. Do not select or link
   the existing wedding or business Vercel projects.
3. Framework: Vite. Root: this repository. Build: `npm run build`. Output: `dist`.
   No environment variables are required.
4. Deploy and confirm the assigned URL. If the suggested address is unavailable,
   update `site.config.ts` canonical URL to the actual address and redeploy.
5. To add a customer domain, use the new project's Settings → Domains. Enter
   the domain and apply the DNS records Vercel provides. Domain availability and
   DNS values depend on the actual project; use the displayed values.
6. Check the deployment in both languages, inspect the initial HTML metadata,
   test every link/QR, and send the customer preview.

CLI alternative, from this new project's directory only:

```sh
npx vercel login
npx vercel
npx vercel --prod
```

Choose a **new** project at the CLI prompt. No existing `.vercel/` linkage has
been copied into this repository. Do not add a sample link to the business site
until you are ready to do that separately.
