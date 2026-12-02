# Signature order setup checklist

## Intake and independent project

- [ ] Send CUSTOMER_INFORMATION_FORM.md and collect required details.
- [ ] Confirm photo/portrait permissions and any credit requirements.
- [ ] Create a separate repository, e.g. ctv-signature-bride-groom.
- [ ] Confirm the remote points to that new repository.
- [ ] Run npm ci and npm run customer:prepare.
- [ ] Review the ignored configuration backup; remove it when no longer needed.

## Wedding configuration and wording

- [ ] Replace bride/groom names, display names and initials.
- [ ] Use approved Burmese name spellings or retain supplied English spelling.
- [ ] Set actual wedding date, venue time zone, start/end timestamps with offsets.
- [ ] Check localized date/time labels match the timestamp and venue time zone.
- [ ] Fill venue/address, public Maps URL and guest instructions.
- [ ] Review invitation, dress code, timeline, roles, gifts and closing in both languages.
- [ ] Confirm all timeline entries are for the single wedding day.
- [ ] Configure variable entourage groups and optional portraits.
- [ ] Remove empty gift methods and unwanted sections.

## Visual assets and colors

- [ ] Replace hero and optional couple/venue/registry/closing photographs.
- [ ] Add meaningful bilingual alt text, actual dimensions and crop positions.
- [ ] Replace public/og-image.jpg and favicon if desired.
- [ ] Delete every original sample photo and unused copy from public/.
- [ ] Delete public/images/gifts/sample-qr.svg.
- [ ] Check SAMPLE_ASSETS.json and validation for leftover original photo bytes.
- [ ] Set primary/secondary/accent/background/text/border/button/decorative colors.
- [ ] Update timelineTones and wedding dress-code swatches.
- [ ] Check readable text and button contrast.

## Gifts, mode and metadata

- [ ] Verify approved registry URLs, Venmo/Zelle handles and QR destinations.
- [ ] Do not request passwords, login credentials or unnecessary sensitive data.
- [ ] Disable demo mode and confirm demo bar, notices and sample countdown disappear.
- [ ] Replace customer metadata title, description, canonical URL and share image.
- [ ] Set attribution preference and default language.
- [ ] Set noindex preference; explain that it is not access control.
- [ ] Ensure .vercel/, .env*, private responses and credentials are not committed.

## Tests and customer review

- [ ] npm run validate
- [ ] npm run typecheck
- [ ] npm test
- [ ] npm run build
- [ ] npm run test:browser (after installing Chromium)
- [ ] Review 320, 375, 390, 430, 768, 1024 and 1440px widths in both languages.
- [ ] Check real iPhone Safari and Android Chrome where available.
- [ ] Check language persistence, keyboard focus, reduced motion and photo crops.
- [ ] Check actual/demo/expired countdown behavior as appropriate.
- [ ] Open every nav anchor and verify hidden sections have no stale links.
- [ ] Check copy-to-clipboard behavior and all real gift links/QR codes.
- [ ] Inspect initial HTML for crawler-readable metadata.
- [ ] Send preview and get customer approval for wording, names and payment destinations.

## Deployment and delivery

- [ ] Create a NEW Vercel project for this customer repository.
- [ ] Root repository, npm run build, output dist, no required environment variables.
- [ ] Check the canonical URL matches the actual assigned domain.
- [ ] Connect custom domain using DNS values supplied by that new Vercel project.
- [ ] Recheck the deployed page, social preview and both languages.
- [ ] Deliver the final link and keep future customer changes in their own repository.
- [ ] Do not change the original wedding or studio deployment during this workflow.
