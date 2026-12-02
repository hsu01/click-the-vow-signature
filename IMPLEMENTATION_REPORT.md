# Signature implementation report

## Delivery

- Project/repository name: **click-the-vow-signature**.
- Independent local repository; fresh Git history, no original remote or history.
- GitHub repository: not created; no GitHub CLI/authentication or token was available.
- Deployment: not performed; no authenticated Vercel access was available.
- Suggested URL: `https://click-the-vow-signature.vercel.app/` (not a live-deployment claim).
- README contains exact GitHub publishing/template setup and Vercel instructions.
- Existing Click the Vow website and original wedding source were left unchanged.

## Original source reused

Source: https://github.com/hsu01/Weddinginvitation
Commit: `116499a9f04a687925da994ffc794f49537a433f`.

The following components retain the original layout, photographic composition,
font families, spacing, or visual structure while receiving configuration,
localization, theme, and accessibility adaptations:

- ModernHero: original cover photograph, large stacked names, date badge,
  gradient overlay, subtle parallax; music controls removed; one semantic h1.
- ModernDateSection: oversized day and venue/address beside source photograph.
- UniqueVenueSection: original image, floating venue card, details, directions,
  calendar link, and guest-instruction cards.
- EventDetailsSection: all 10 active original events and alternating gradient
  timeline layout; original icons and colors; improved narrow-screen wrapping.
- RefinedDressCode: original attire advice and eight named color swatches.
- EntourageSection: original roles and all 13 names, variable-length groups,
  optional member portraits.
- RegistrySection: original photograph, rounded card, expandable gift details;
  rewritten data rendering removes financial identifiers and adds demo safety.
- FinalSectionNew: original closing background, full names and thank-you layout.
- TopNavbar: original rounded active-link treatment, adapted for available
  sections, short mobile labels, localization and dynamic optional links.
- CountdownSection: original typographic direction with corrected date/timezone,
  nonnegative countdown and localized post-wedding state.

Five original image files are retained as optimized WebP; the hero is also
cropped for social sharing. See README and templates/SAMPLE_ASSETS.json for the
exact source mapping and hashes. No stock or AI photographs were added.

## Package scope and removed functionality

Retained: one-page invitation, actual date, names/photos, countdown, venue and
Maps, day timeline, English/Burmese toggle, attire/swatches, entourage,
Venmo/Zelle/registry configuration, gift QR images, palette configuration,
closing and optional studio attribution.

Absent from the new repository: RSVP components/submissions/confirmations,
Google Apps Script and Sheets setup/integrations, guest records, Our Story,
interactive gallery/lightbox, multi-day events, music/audio assets/controls,
snow and unused original photos, original active payment QR files and financial
identifiers. No backend or environment variables are required.

## New functionality

- Typed wedding, theme and site configuration under src/config/.
- Distinct interface translations under src/i18n/.
- Unicode Burmese fonts, immediate switching, persistent language selection,
  document language updates, fallback only where proper-name spellings are absent.
- Demo bar and promotion removal controlled by one demoMode flag.
- Rendered demo gift data strips payment URLs, handles and active QR images.
  Non-payment QR images are generated from the demo canonical URL.
- Actual historical countdown and explicitly labeled optional future demo timer.
- Customer mode ignores demo countdown and uses actual customer metadata/gifts.
- Optional sections do not render or leave stale navigation links.
- Dynamic theme CSS variables, original timeline tone pairs, and text/button
  contrast validation.
- Initial-HTML Open Graph/Twitter metadata, canonical, favicon, theme color,
  configurable robots/noindex.
- Local image/reference, required copy, date/timezone, URL, placeholder and
  original sample-photo validation before production builds.
- Customer setup command, clean typed configuration examples, questionnaire
  and repeatable order checklist.

## Tests actually executed

- Dependencies installed successfully.
- Configuration validation: passed.
- TypeScript: passed, including the customer example configurations.
- Unit/integration tests: **7 passed**.
- Chromium browser tests: **20 passed**.
- All requested widths, 320/375/390/430/768/1024/1440px, in both languages:
  no document horizontal overflow, valid section anchors, loaded photos,
  functional gift expansion, no excluded form/audio controls, no page errors.
- Language persistence, expired historical countdown, advancing demo countdown,
  customer configuration/theme/timeline/entourage changes, optional-section
  omission and demo gift sanitization: passed.
- Separate fictional customer production build: passed, with custom names,
  date, venue, theme, timeline, entourage, gift links and customer metadata.
- Customer preparation command and rejection of unfilled customer placeholders:
  passed in an isolated temporary copy.
- Sample configuration was left active and unchanged after customer tests.
- Production build: passed using Vite 6.4.6.
- Desktop and mobile English/Burmese screenshots reviewed from browser test
  output, including the hero and timeline.
- npm audit after compatible Vite/Tailwind updates: zero reported vulnerabilities
  at the time checked.
- Original source Git status remained clean; the business site's existing diff
  fingerprint was unchanged by this task.

No lint tool is configured, so no lint result is claimed. Test runner emitted
an environment warning about NO_COLOR/FORCE_COLOR; this does not affect the app.

## Review items and practical limits

- No real-device iPhone Safari or Android Chrome session was available.
  Automated Chromium responsive tests do not replace those device checks.
- The original live site could not be fetched through the available web reader.
  Design work followed its downloaded source, photographs and styles.
- Burmese spellings of the couple's names, entourage names and proper venue
  names were not supplied. Their English spellings remain; no name spelling was
  invented. Review editable Burmese prose with the couple before publication.
- No original entourage photographs were available. Portrait fields are optional.
- No separate reusable floral/decorative illustrations were found in the reused
  source sections. Original photographs and visual details provide the decoration.
- The source date is historical. A celebratory message is the default; an optional
  labeled demo timer is available without changing the wedding date.
- The canonical demo URL is the suggested address; update it if Vercel assigns a
  different URL. GitHub repository/template status and live URL await publishing.
- Confirm the couple's permission for commercial sample photography use.
- Google Fonts is the only external font provider; system fonts are fallbacks.
  No analytics/tracking or payment processing is installed.
- Customer mode detects original image bytes, including renamed copies. Manual
  review is still necessary for transformed copies and assets outside public/.
- A noindex setting does not make a public invitation private.
