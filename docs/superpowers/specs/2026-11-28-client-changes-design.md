# Client changes, batch 2 (2026-11-28)

Source: Qasim's call notes with the client (Ahmed), plus five annotated screenshots. Approved by Qasim with the recommended defaults.

## Decisions

- **Brand marquee:** brand names as text in Host Grotesk (muted, brand-dot separators), not logo artwork. Brands: Philips, GE HealthCare, Mindray, Dräger, Siemens Healthineers, Alcon, Masimo, Stryker, Olympus, Karl Storz. On Home (after What we do) and Disposition (after What we buy). Reduced motion: a static wrapped list.
- **Legal:** privacy and terms rewritten for an HTM business that buys and sells used medical equipment; published (`approved: true`) and flagged in HANDOFF for Ahmed or a lawyer to review.
- **HEAL 365:** brand band in the old "We buy" slot on Home. Copy only says it is HEAL's customer portal and is coming soon. Button goes to Contact until `home.heal365.url` is set, then it links out.
- **Disposition "What we buy":** four photo tiles: Medical equipment (04), Imaging equipment (24, new), In-date patient monitoring supplies (21), In-date surgical supplies (25, new).
- **Wording:** "developing countries", not "3rd world".
- **Missing inputs stay `null`** and render nothing: public eBay and DOTmed URLs (the supplied ones are seller dashboards), LinkedIn URL, HEAL 365 URL, proof-of-work photos.

## Page changes

**Home:** hero labels removed; card numbers removed; Service card summary and What we do chips name the new service categories. Statement points lose their numbers and gain an in-date supplies card. "We buy" replaced by HEAL 365; "Equipment we know" removed; brand marquee added. Lifecycle steps show a dot instead of a numeral.

**Asset Disposition:** new categories, marquee, step numbers removed, FAQ "Where do you operate?" says nationwide.

**Service:** `/service` becomes a hub (hero, three category cards, How we help without numbers, request form). Three new pages, each with hero, "what's included", detail section and the service request form:
- `/service/professional-services`: installation, de-installation, technicians on demand; proof of work section hidden until real examples exist.
- `/service/biomedical-equipment-management`: service, repair, preventive maintenance, calibration; equipment cards (ventilators, ultrasound, histology) and the "ask us" banner. Structure after enbiocorp.com.
- `/service/rural-healthcare`: budget-friendly service for facilities on tight budgets. Structure after cure-us.com (free first conversation, flexible as-needed coverage, buying idle equipment to fund service).
The service form's equipment select becomes a service category select. Nationwide is stated on the hub and FAQ.

**Shop:** each category card gets "View on eBay" and "View on DOTmed" buttons, shown once the public store URLs exist.

**About:** story lead becomes "We help hospitals and healthcare facilities by retiring their surplus and in-date equipment, making sure it is reused, resold or recycled responsibly."

**Footer:** LinkedIn in the social row once its URL exists (already wired).

**Numbering:** removed everywhere: nav, mobile menu, breadcrumbs, hero cards, What we do, statement points, step lists, How we help, Planning eyebrows, shop store cards. The `index` fields are deleted from content.

## Routes

16 → 19 (three service sub-pages).

## Verification

`npx tsc --noEmit`, `npx eslint src`, `npx next build` (19 routes), `npx vitest run`, SSR greps for the new pages. Qasim does the visual pass.
