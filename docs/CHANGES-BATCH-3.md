# HEAL site: client changes, batch 3 (2026-12-06)

Spec for Claude Code. Written by Qasim (with Claude) after reviewing batch 2 (`2b080dc`) against Ahmed's full WhatsApp brief, the live preview and the reference sites.

**Read first:** `CLAUDE.md`, `docs/HANDOFF.md`, `docs/superpowers/specs/2026-11-28-client-changes-design.md`. All the CLAUDE.md rules still apply (MaskText line arrays, Section themes, one easing, no page max-w, Qasim does all visual testing, copy style, delete orphans).

**What this batch is:** batch 2 got the structure right. What is missing is depth, the Heal365 story, real brand logos, working store links and SEO. Do not redo batch 2. Build on it.

**Copy in this file is final and approved.** It was written from Ahmed's brief and his answers (2026-12-06). Use it word for word; there are no open questions left. Break paragraphs into hand-set `Lines` yourself (under ~45 characters per line, add `mobile` arrays where the desktop breaks read badly at 375). Anything still `null` below stays `null` and renders nothing.

---

## 0. Ahmed's brief, mapped (status after batch 2)

| # | Ahmed asked | Batch 2 | Batch 3 does |
|---|---|---|---|
| 1 | Remove "Heal Med LLC, Sacramento, CA" and "Planning, Disposition, Service" from the home hero | Done | Verify only |
| 2 | Add a Heal365 section somewhere | Placeholder band, "coming soon", links to Contact | Real band, a `/heal365` page, header/footer/disposition links, live portal URL (§3) |
| 3 | Remove the equipment list from "What we buy" (Disposition) | Done, 4 category tiles | Add one-line descriptions, anchors, a supplies section (§5) |
| 4 | Categories: medical equipment, imaging equipment, in-date patient monitoring supplies, in-date surgical supplies | Done | Keep |
| 5 | Moving **logo** marquee of brands we buy | Text names, not logos | Real logo files, monochrome (§2) |
| 6 | Service: categories, each with its own page, nationwide; remove old categories | Hub + 3 thin pages | Full pages modelled on enbiocorp.com, carrotmedical.com, cure-us.com (§4) |
| 7 | Professional services: installation, de-installation, hiring on demand, proof of work | Thin page, proof hidden | Adds relocation, staffing models, project support, a "Work we do" gallery with stock photos |
| 8 | Biomedical equipment management: service, repair, PM, calibration, ventilators and other equipment (ref enbiocorp.com) | Thin page | Full scope, equipment list, compliance records, coverage models, FAQ |
| 9 | Rural healthcare: budget-friendly service (ref cure-us.com) | Thin page | Who it is for, budget levers, refurbished + buy-back loop, FAQ |
| 10 | In-date supplies message (we buy them, send them to countries that lack capital) | Card in the statement section | Keep the card, add a full section on Disposition |
| 11 | Shop: eBay and DOTmed links on the three products | Built, hidden (URLs are seller dashboards) | Use Ahmed's links as supplied, per-category overrides ready (§6) |
| 12 | About: "We help hospitals and healthcare facilities by retiring their surplus and in-date equipment..." | Done | Keep |
| 13 | Privacy policy for the HTM / used equipment business | Done, needs legal review | Add Heal365 account section and a trademark notice (§8) |
| 14 | Socials: HEAL's LinkedIn | Wired, URL `null` | No public company page found; stays `null` |
| 15 | Remove numbering everywhere, also Equipment Planning | Done | Grep check only (§9) |
| 16 | Ahmed's line "We recover the value of hospital assets" (19 Nov) | Not used | Disposition h1 + meta (§5) |

---

## 1. Global

### 1.1 Naming
- The portal is **Heal365**, one word, same as the portal's own UI ("Sign in to Heal365"). Replace every "HEAL 365" in content, comments, tests and docs.

### 1.2 `src/content/site.ts`
- Add:
  ```ts
  heal365: {
    name: "Heal365",
    url: "https://heal365.healmedllc.com",
    signInUrl: "https://heal365.healmedllc.com/sign-in",
  }
  ```
- Replace `stores` with the model in §6.
- `social.linkedin` stays `null` (no public HEAL company page exists yet). `social.instagram` stays `null`.
- Add `serviceArea: "Nationwide, from Sacramento, California"` and use it in the contact card and JSON-LD `areaServed`.
- Add `brandsDisclaimer: "Brand names and logos belong to their owners and are shown only to identify equipment we buy. HEAL is not affiliated with or endorsed by these manufacturers."`

### 1.3 Header
- Keep the six nav items and the "Sell equipment" button.
- Add a quiet text link **"Client sign in"** before the button on desktop (≥1024), linking to `site.heal365.signInUrl`, external, `type-small`, same colour logic as nav links. No icon pill, just the text with the small `arrow-up-right` icon.
- Mobile menu: add "Heal365" as a seventh link (goes to `/heal365`) and "Client sign in" in the bottom bar next to phone and email.

### 1.4 Footer
- Columns become: **Services** (Equipment Planning, Asset Disposition, Service), **Service** (Professional services, Biomedical equipment management, Rural healthcare), **Company** (Our story, Team, Careers, Heal365), **Shop** (Cables, Parts, Batteries, eBay store, DOTmed store when set).
- Add a line under the legal row: "Serving hospitals and healthcare facilities nationwide."
- Social row: LinkedIn appears when set (already wired). No change.

### 1.5 Brand line
- Keep "Providing a second life to your asset." as the brand line.
- Ahmed's line "We recover the value of hospital assets." becomes the Disposition h1 (§5) and goes into the Disposition and Home meta descriptions.

---

## 2. Brand logo marquee (replaces the text marquee)

Ahmed asked for a moving logo strip, not names.

### 2.1 Files
- Qasim adds official logo files to `public/brands/`: `philips.svg`, `ge-healthcare.svg`, `mindray.svg`, `drager.svg`, `siemens-healthineers.svg`, `alcon.svg`, `masimo.svg`, `stryker.svg`, `olympus.svg`, `karl-storz.svg`.
- **Do not draw, trace or recreate any logo.** Only render the files Qasim supplies. If a file is missing, render that brand's name as text in the strip (current style) so the build never breaks. Add a vitest that lists which logos are missing (warning output, not a failure).
- Run each SVG through SVGO (`npx svgo`, dev only, not a dependency) to strip metadata. Never change the artwork's shapes or proportions.

### 2.2 Content (`site.brands`)
```ts
brands: {
  label: "Brands we buy",
  items: [
    { name: "Philips", logo: "/brands/philips.svg" },
    { name: "GE HealthCare", logo: "/brands/ge-healthcare.svg" },
    { name: "Mindray", logo: "/brands/mindray.svg" },
    { name: "Dräger", logo: "/brands/drager.svg" },
    { name: "Siemens Healthineers", logo: "/brands/siemens-healthineers.svg" },
    { name: "Alcon", logo: "/brands/alcon.svg" },
    { name: "Masimo", logo: "/brands/masimo.svg" },
    { name: "Stryker", logo: "/brands/stryker.svg" },
    { name: "Olympus", logo: "/brands/olympus.svg" },
    { name: "Karl Storz", logo: "/brands/karl-storz.svg" },
  ],
}
```
(Ahmed wrote "Dragon", "GEE", "Seimens", "striker": these are Dräger, GE HealthCare, Siemens Healthineers, Stryker.)

### 2.3 Rendering
- Each logo is a CSS mask (`mask-image: url(...)`, `background-color: currentColor`) so every logo prints in one colour: `--muted` at rest. Height `calc(36 * var(--multiplier))` desktop, 28px floor on phones; width from the file's aspect ratio (read it at build time from the SVG `viewBox` in a small helper, store it in content so there is no layout shift).
- Gap between logos `calc(72 * var(--multiplier))`. No dots between logos.
- Fine pointer only: hovering the strip slows it (playback rate 0.4 via the existing Marquee). No colour change on hover.
- Edge fade: a mask gradient on the track, 8% each side.
- Screen readers: keep the `sr-only` list, each item reads "Philips" etc. Track is `aria-hidden`.
- Reduced motion: logos wrap as a still grid (5 per row desktop, 3 on phones).
- Under the strip, `type-small text-muted`, centred or left at the margin: `site.brandsDisclaimer` (Disposition only; Home shows the strip without it).
- Placement unchanged: Home after What we do; Disposition after What we buy.

---

## 3. Heal365

Heal365 is HEAL's hospital portal (separate Next.js + Supabase app, live at `https://heal365.healmedllc.com`). Hospitals sign in and see every device they handed to HEAL: where it is, who holds it, and the proof (certificates, manifests, bills of sale). The site should present it as a reason to choose HEAL, not as a software product for sale.

Facts you may state (they are what the portal does): device registry searchable by tag, serial number or asset ID; custody log recording every handoff (who held the device, when, the proof); documents per device (certificates of data sanitization, pickup manifests, bills of sale) ready to download; pickup requests by spreadsheet upload or one by one, HEAL confirms a pickup window; team access with roles (admin, member, viewer); two-step sign-in; QR labels on devices; no patient data stored; each hospital sees only its own records.

Heal365 is **included for every hospital HEAL works with**, at no extra cost. Say "included"; you may say "no extra cost".

Do not state: user counts, hospital names, uptime, certifications, hosting region.

### 3.1 New route `/heal365` (`src/app/(site)/heal365/page.tsx`, content in `src/content/heal365.ts`)

Theme rhythm: brand hero → light → dark → light (surface) → tint → brand footer.

**Hero (PageHero)**
- Breadcrumb: Heal365
- h1: "Every device you hand us, on the record."
- Lead: "Heal365 is HEAL's client portal, included for every hospital we work with. Sign in to see each device we collect from you, where it is, who holds it, and the paperwork that proves it."
- CTAs: "Sign in to Heal365" (external, `signInUrl`) · "Request access" (`#access`)
- Visual: a screenshot of the portal overview in a framed device mockup straddling into the next section (same 21:9 straddle as other page heroes). Files: `public/heal365/overview.webp` (2400×1350) and `public/heal365/device.webp`. Qasim captures these from the demo hospital (Sierra Pines). `null`-safe: if the files are missing, fall back to photo 27.

**What you see** (light, cards, 3 columns desktop, 1 on phones)
- Eyebrow: "What you see"
- h2: "Your equipment, from pickup to its next home."
- Cards:
  1. "Every device in one place" · "Search any device by tag, serial number or your own asset ID. See its status and where it is today."
  2. "A custody log for each device" · "Every handoff is recorded: who held the device, when, and the proof. Nothing is edited after the fact; a correction is a new entry."
  3. "Paperwork, ready for an audit" · "Certificates of data sanitization, pickup manifests and bills of sale sit beside the device they cover, ready to download."
  4. "Pickups without the back-and-forth" · "Upload a spreadsheet or add devices one by one. We confirm a pickup window and it shows on the request."
  5. "Access for your whole team" · "Invite colleagues as admins, members or viewers. Finance can see the numbers without changing anything."
  6. "What needs attention" · "Overdue pickups, devices waiting on a data wipe and missing certificates are flagged on your overview."

**How it works** (dark band, StepCards with dot markers, no numbers)
- Eyebrow: "How it works"
- h2: "The record starts at your first pickup."
- Steps:
  - "We set you up" · "We add your hospital and facilities, and invite your team."
  - "You request a pickup" · "Send the list through Heal365. We confirm the window."
  - "We tag every device" · "Each device gets a label, so it can be traced from your floor onward."
  - "Every step is recorded" · "Collection, receipt, data wipe and the final outcome each add an entry with proof."
  - "You download the proof" · "Certificates and documents appear as each device moves."

**Built for compliance teams** (light surface, two-column: text left, list right)
- Eyebrow: "Security"
- h2: "Device records only. Never patient data."
- Body: "Heal365 holds equipment records, not patient information. Each hospital sees only its own devices, and every sign-in can be protected with a second step."
- List: "No patient data stored" · "Each hospital's records kept separate" · "Two-step sign-in" · "Append-only custody log"

**Request access** (tint, `id="access"`, reuses the contact form with a hidden `topic: "heal365"` field so the email subject reads "Heal365 access request")
- Eyebrow: "Request access"
- h2: "Working with HEAL? Get your hospital set up."
- Lead: "Heal365 is included for every hospital we work with, at no extra cost. Tell us who you are and we'll set up your account."
- Secondary link under the form: "Already have an account? Sign in" → `signInUrl`.

**FAQ** (Accordion, FAQPage JSON-LD)
- "Who can use Heal365?" · "Every hospital, health system and facility that works with HEAL. Each one gets its own account."
- "Does Heal365 cost extra?" · "No. It's included for every hospital we work with."
- "What documents can I download?" · "Certificates of data sanitization, pickup manifests and bills of sale, each attached to the device it covers."
- "Does Heal365 store patient information?" · "No. It holds equipment records only. Photos are checked for patient labels before they are uploaded."
- "Can more than one person from our hospital use it?" · "Yes. Your admin can invite colleagues as admins, members or viewers."
- "How do I sign in?" · "Go to heal365.healmedllc.com and use the email your hospital admin or HEAL invited."

### 3.2 Home band (replace `home.heal365`)
- Eyebrow: "Client portal"
- Wordmark (display): "Heal365"
- h2: "Every device, on the record."
- Body: "Every hospital we work with gets Heal365, included. Track each device: where it is, who holds it, and the certificates that prove it."
- CTAs: "See how Heal365 works" (`/heal365`, primary) · "Client sign in" (external, outline)
- Optional right-side visual: the `device.webp` screenshot, cropped, if the file exists. If not, keep the current text-only layout.

### 3.3 Disposition tie-in
Un-hide the fourth "Why sell to HEAL" card (currently `null`):
- "Every device on the record" · "Track pickups, custody and certificates for each device in Heal365, our client portal, included when you work with us." Link: "About Heal365" → `/heal365`.

---

## 4. Service

References studied: enbiocorp.com (biomedical equipment management: equipment-specific scope, PM framed around compliance and audits, Joint Commission / CMS / NFPA 99 named, FAQ, nationwide), carrotmedical.com repair and installs pages (installs, moves and relocation of imaging, booms, lights; OEM equipment from any brand; installs planned around downtime; "install team in action" gallery; Get a quote), cure-us.com (staffing for short or long projects, traveling "jump teams" for inspections and installs, no-cost assessment, buying idle equipment to fund service, bringing outside contracts in-house). Use their structure and scope ideas. Copy none of their text, claims, prices, guarantees or certifications.

### 4.1 Template changes (`ServiceCategoryPage`)
Each sub-page renders, in order:
1. **Hero** (exists)
2. **Overview** (light): eyebrow + h2 + one `type-lead` paragraph + a 2 to 4 item "At a glance" list on the right. This is the main SEO paragraph.
3. **What's included** (exists, more items; 2 columns of cards on desktop, each card title + 2-line body)
4. **Page-specific block** (see each page): equipment list, staffing models, who-it-is-for, proof of work
5. **How it works** (dark StepCards, exists)
6. **Why HEAL** (3 points, light)
7. **FAQ** (Accordion, FAQPage JSON-LD)
8. **Related services** (surface): two cards for the other two service pages + one for Asset Disposition, each with title, one line, arrow
9. **Request form** (exists, pre-selected)

Content type additions in `service.ts`: `overview: { eyebrow; h2; body; glance: string[] }`, `faq: FaqItem[]`, `related: ServiceSlug[] | "asset-disposition"`, and a discriminated `extra` block per page.

### 4.2 `/service` hub
- Hero h1: "Biomedical service, wherever your equipment is." Lead: "Installation, repair, maintenance and calibration for hospitals, clinics and labs across the US, plus budget-friendly service for rural facilities."
- Add an overview paragraph under the hero: "HEAL is run by a biomedical engineer. We install, move, repair, maintain and calibrate clinical equipment, supply technicians when your team is short, and help rural facilities keep equipment working on a tight budget. We work nationwide from Sacramento, California."
- Categories, How we help, form: keep. Add a short FAQ:
  - "Where do you work?" · "Nationwide. We're based in Sacramento, California, and work with facilities across the US."
  - "Do you service equipment you didn't sell?" · "Yes, wherever it was bought. Send us the make and model and we'll confirm."
  - "How do I request service?" · "Use the form below or call (347) 837-9746. The make, model and what's happening is enough to start."

### 4.3 `/service/professional-services`
- Hero h1: "Installation, moves and technicians on demand." Lead: "We install, de-install and relocate medical equipment, and supply biomedical technicians when you need extra hands, anywhere in the US."
- **Overview**
  - Eyebrow: "Professional services"
  - h2: "Hands-on help for the work around your equipment."
  - Body: "New equipment needs installing and testing. Old equipment needs disconnecting, wiping and taking away. Rooms get renovated and departments move. And sometimes your team simply needs another technician for a week. HEAL plans and does this work with you, so equipment is safe, tested and documented when we hand it back."
  - At a glance: "Nationwide" · "Planned around your downtime" · "Tested before handover" · "Old equipment bought back"
- **What's included**
  - "Installation" · "Delivery, set-up, connection and performance testing, so new or refurbished equipment is ready for clinical use."
  - "De-installation" · "Safe disconnection, data wiping for devices that store data, packing and removal when equipment is retired."
  - "Relocation" · "Moving equipment between rooms, floors or sites: de-install, move, re-install and test, in one job."
  - "Technicians on demand" · "Biomedical technicians for a day, a project or longer-term cover while your team is short."
  - "Inspection teams" · "A team that travels to you for annual inspections, PM backlogs or a new department opening."
  - "Inventory and asset counts" · "A walk-through of what you own and where it is, so your equipment list matches the floor."
- **Extra: Staffing models** (light, three columns)
  - Eyebrow: "Hiring on demand"
  - h2: "Extra hands, sized to the job."
  - "Short-term cover" · "Leave, vacancies or a busy month. A technician who fits into your team's routine."
  - "Project teams" · "Go-lives, renovations and inspection backlogs, planned and delivered as one project."
  - "Ongoing support" · "Regular days on site each month for facilities without a full-time biomed team."
- **Extra: Work we do** (fills `service.proofOfWork`, now not `null`). Gallery of 6 stock photos (Unsplash, via `scripts/fetch-stock-photos.mjs`, new slots 46 to 51, 4:5 except one 21:9 lead), I4 collage, each with a title and one line. These are stock photos, so the section shows **the kinds of jobs we do, not specific past projects**: no facility names, no dates, no "case study" or "recent work" wording. Swap in real job photos later without changing the copy.
  - Eyebrow: "Work we do"
  - h2: "The jobs we're called in for."
  - Items (photo direction in brackets):
    1. "Imaging installs" · "Delivery, set-up and testing of imaging equipment." (technician with an ultrasound or X-ray system)
    2. "Monitoring system set-up" · "Patient monitors mounted, connected and checked." (wall-mounted monitors in an empty patient room)
    3. "Department moves" · "Equipment de-installed, moved and re-installed in one job." (equipment on carts in a hospital corridor)
    4. "Bench testing" · "Devices tested before they go back into service." (technician at a bench with test equipment)
    5. "Retired equipment removal" · "Disconnected, wiped, packed and taken away." (packed equipment or pallets in a loading area)
    6. "Technicians on site" · "Extra hands when your team is short." (technician in scrubs or polo working on a device, face not the focus)
  - Rules: no patients, no readable patient data, no visible hospital branding. Record credits in `docs/PHOTO-CREDITS.md`.
- **Equipment we install and move** (simple wrapped chip list, part of the extra block): "Patient monitoring systems" · "Ultrasound" · "X-ray and imaging" · "Surgical lights and booms" · "Ventilators and anesthesia" · "Beds and stretchers" · "Lab and histology equipment"
- **How it works**: "Tell us the job" (equipment, site, timing; a list or photos is enough) · "We plan it with you" (scope, people and schedule agreed before anyone arrives, built around your downtime) · "We do the work" (on site, by biomedical technicians) · "Tested and documented" (equipment tested before handover, with a record of what was done).
- **Why HEAL**: "Engineer-led" (every job planned or checked by a biomedical engineer) · "One partner" (install, move, service and buy the old equipment in the same job) · "Nationwide" (we travel to you).
- **FAQ**
  - "Do you install equipment you didn't sell?" · "Yes, wherever it was bought. Send us the make and model and we'll confirm."
  - "Can you work around our clinical schedule?" · "Yes. Tell us when the room or department can go down and we plan the work around it."
  - "What happens to the equipment we're replacing?" · "We can de-install it, wipe any data and make you an offer for it. See Asset Disposition." (link)
  - "Can we hire a technician for a short period?" · "Yes, for a day, a project or longer-term cover. Tell us the dates and the work."
  - "Where do you work?" · "Nationwide. We're based in Sacramento, California, and travel to facilities across the US."
- Related: Biomedical equipment management, Rural healthcare, Asset Disposition.

### 4.4 `/service/biomedical-equipment-management`
- Hero h1: "Biomedical equipment management." Lead: "Repair, preventive maintenance and calibration for ventilators, monitors and the rest of your clinical equipment, nationwide."
- **Overview**
  - Eyebrow: "Equipment management"
  - h2: "Keep every device safe, accurate and in use."
  - Body: "Biomedical equipment management is the work that keeps clinical devices ready for patients: fixing what breaks, servicing it on schedule, checking it reads true and keeping the records that prove it. HEAL does this for hospitals, clinics and labs that need an outside team or extra support for their own."
  - At a glance: "Repair and preventive maintenance" · "Calibration and safety testing" · "Service records for every job" · "Nationwide"
- **What's included**
  - "Corrective repair" · "Fault finding and repair to get devices back on the floor, with parts from our own inventory where it helps."
  - "Preventive maintenance" · "Scheduled servicing to manufacturer recommendations, catching wear and drift before they become downtime."
  - "Calibration" · "Checking and correcting readings and outputs so devices stay accurate."
  - "Electrical safety testing" · "Safety checks on clinical devices at inspection, after repair and before reuse."
  - "Performance verification" · "Testing against manufacturer specifications before equipment goes back into use."
  - "Incoming inspection" · "Checking new and refurbished equipment before it reaches patients."
  - "Records you can show a surveyor" · "Every job documented, so your maintenance history is ready when it's asked for."
  - "End-of-life planning" · "Advice on repair versus replace, and a buyer for what you retire." (link to Equipment Planning)
- **Extra: Equipment we service** (keep the three photo cards Ventilators, Ultrasound, Histology; add a wrapped list below them): "Anesthesia machines" · "Patient monitors" · "Infusion pumps" · "Defibrillators" · "Sterilizers and autoclaves" · "Surgical tables and lights" · "Endoscopy" · "Lab analyzers". Keep the "Other equipment? Ask us" banner. Fill the three cards' `spec` lines now: "Critical care · Transport · Home" / "Cart-based · Portable · Probes" / "Microtomes · Processors · Embedding".
- **Extra: Coverage that fits** (light, three columns)
  - Eyebrow: "Ways to work with us"
  - h2: "As needed, on a schedule, or alongside your team."
  - "As needed" · "Call us when something breaks. You pay for the work done."
  - "Scheduled program" · "A planned maintenance schedule for your inventory, with visits and records handled by us."
  - "Support for your team" · "Extra hands and engineering backup for an in-house biomed department."
- **Compliance band** (own quiet band after Coverage, light surface, two columns):
  - Eyebrow: "Compliance"
  - h2: "Records ready when the surveyor asks."
  - Body: "Our work and records follow manufacturer recommendations and support what The Joint Commission, CMS and NFPA 99 expect from your equipment program. Every repair, inspection and calibration is documented against the device it covers."
  - List: "The Joint Commission" · "CMS Conditions of Participation" · "NFPA 99" (plain text list, no logos, no "certified" or "accredited" wording)
- **How it works**: "Send us your list or the fault" · "We assess and quote" · "We service and test" · "You get the record".
- **Why HEAL** (replace current steps block): "A direct line to the engineer" (not a call center) · "Straight answers" (repair or replace, we tell you plainly) · "Parts and equipment in-house" (we buy and refurbish equipment, so parts and replacements are closer to hand).
- **FAQ**
  - "What is the difference between preventive maintenance and repair?" · "Repair fixes a device after it fails. Preventive maintenance services it on a schedule so it fails less often and stays accurate."
  - "How often should equipment get preventive maintenance?" · "It depends on the device and its manufacturer's recommendations. We help you set a schedule for your inventory."
  - "Do you service equipment from any manufacturer?" · "Send us the make and model and we'll confirm whether we can service it."
  - "Which standards does your work support?" · "Our work and records support what The Joint Commission, CMS and NFPA 99 expect from a hospital's equipment program."
  - "Can you work alongside our in-house biomed team?" · "Yes. We can take on overflow, specialty equipment or PM backlogs while your team handles the rest."
  - "Do we get service records?" · "Yes. Every job is documented for your maintenance history."
- Related: Professional services, Rural healthcare, Equipment Planning.

### 4.5 `/service/rural-healthcare`
- Hero h1: "Equipment service for rural healthcare." Lead: "Budget-friendly repair, maintenance and refurbished equipment for rural hospitals and clinics working on a tight budget."
- **Overview**
  - Eyebrow: "Rural healthcare"
  - h2: "Big-system service, sized for a small budget."
  - Body: "Rural hospitals and clinics need the same safe, working equipment as a large health system, often without an in-house biomed team and with service contracts priced for someone much bigger. HEAL gives rural facilities engineer-led service they can afford: pay for what you need, plan visits to keep travel costs down, and turn equipment you no longer use into budget for what you do."
  - At a glance: "Free first conversation" · "Service sized to your budget" · "Refurbished equipment when new is out of reach" · "Nationwide"
- **Extra: Who it's for** (chip list, light): "Critical access hospitals" · "Rural health clinics" · "Community hospitals" · "Federally qualified health centers" · "Tribal health facilities" · "Small surgery and imaging centers"
- **What we offer** (replaces current 4 items)
  - "Pay for what you need" · "Service scoped to your equipment and your budget, not to a large health system."
  - "Planned visits" · "We group maintenance into planned visits where we can, to keep travel costs down."
  - "Preventive maintenance" · "A schedule that keeps equipment running and avoids costly breakdowns."
  - "Refurbished equipment" · "Tested, refurbished equipment from our inventory when new is out of reach."
  - "Value from idle equipment" · "We buy equipment you no longer use, so it helps fund what you need." (link Asset Disposition)
  - "Help planning replacements" · "A clear view of what to repair, what to replace and when, so capital goes further." (link Equipment Planning)
- **How it works**: "Talk to us" (free first conversation: what you have, what's failing, your budget) · "Get a plan" (what to do now, what can wait, what it costs) · "Keep running" (service on a schedule that works for you).
- **Why HEAL**: "Engineer-led" · "Straight answers on cost" · "One partner for service, parts and buy-back".
- **FAQ**
  - "Do you work with critical access hospitals?" · "Yes. Rural and critical access hospitals are who this service is built for."
  - "Can you reach remote facilities?" · "Yes. We work nationwide and plan visits to keep travel costs down."
  - "Can selling equipment help pay for service?" · "Often, yes. Equipment you no longer use can be sold to HEAL and put toward what you need."
  - "What does the first conversation cost?" · "Nothing. Tell us what you have and what your budget looks like."
- Related: Biomedical equipment management, Professional services, Asset Disposition.

### 4.6 Photos
- Rural: replace the country-road photos (44, 45) with something that reads as healthcare: a small clinic exterior or a technician at a bedside monitor. Use `scripts/fetch-stock-photos.mjs` with Unsplash, same rules as before (no patients' faces, no readable patient data). Keep the old slots if nothing better is found and note it in HANDOFF.

---

## 5. Asset Disposition

- **Hero h1:** "We recover the value of hospital assets." (mobile: "We recover", "the value of", "hospital assets.")
- **Lead:** "We buy surplus and retired medical equipment, imaging systems and in-date supplies, at a fair value. We handle the removal and the paperwork."
- **What we buy**: keep the four tiles; add a one-line caption under each title and an `id` per tile:
  - `#equipment` "Medical equipment" · "Surplus and retired clinical equipment, working or not."
  - `#imaging` "Imaging equipment" · "Imaging systems and their parts, from single units to full rooms."
  - `#monitoring-supplies` "In-date patient monitoring supplies" · "Unopened supplies that are still in date."
  - `#surgical-supplies` "In-date surgical supplies" · "Unopened surgical supplies that are still in date."
  Tile links go to `#offer` (keep). No equipment lists anywhere on this page.
- **New section "In-date supplies"** (`id="supplies"`, after the brand marquee, brand or tint theme, photo 25 on the right with I3 wipe):
  - Eyebrow: "In-date supplies"
  - h2: "Good supplies shouldn't end up in the trash."
  - Body: "Many hospitals throw away supplies that are still in date, from patient monitoring to surgical. We buy them, and send them to facilities in developing countries that lack the capital to buy new. Your surplus is put to use, and you recover part of what it cost."
  - What we look for (list): "Unopened, in original packaging" · "At least 12 months before expiry" · "Patient monitoring and surgical supplies" · "Stored clean and dry, as the label says"
  - Small print under the list (`type-small text-muted`): "Shorter dates? Send us the list anyway and we'll tell you what we can do."
  - CTA: "Sell your supplies" → `#offer`
- **Offer form**: add "In-date supplies" as an option to the equipment/category field if the form has one; else add a "What are you selling?" select: Medical equipment · Imaging equipment · In-date supplies · A mix.
- **Why sell**: un-hide card 4 (§3.3).
- **FAQ**: add
  - "Do you buy in-date medical supplies?" · "Yes. We buy unopened patient monitoring and surgical supplies with at least 12 months before expiry. Shorter dates, send us the list anyway."
  - "Do you buy imaging equipment?" · "Yes, from single units to full rooms. Send us the make, model and age."
  - "Can we track our equipment after you collect it?" · "Yes. Hospitals that work with us follow each device in Heal365, our client portal, including its certificates." (link)

---

## 6. Shop: eBay and DOTmed links

Decision (Qasim, 2026-12-06): use the links Ahmed supplied, as they are. Every store button on the site appears now.

`src/content/site.ts`:
```ts
const stores = {
  ebay: "https://www.ebay.com/sh/lst/active",
  dotmed: "https://www.dotmed.com/users/my/listings.html",
};
```
`src/content/shop.ts`: each category gets optional overrides, all `null` for now:
```ts
{ id: "cables", ..., ebayUrl: null as Pending<string>, dotmedUrl: null as Pending<string> }
```
Rule: category button uses its override, else the store URL. Labels: "View on eBay", "View on DOTmed". All open in a new tab with `rel="noopener noreferrer"`. Remove the comment in `site.ts` that says these links are not used, and update HANDOFF. Store links show on: Shop hero, the three category cards, store cards, Home shop, footer, JSON-LD `sameAs` (leave the two dashboard URLs **out** of `sameAs`; only public profile URLs belong there).

If HEAL's public store URLs appear later, swapping the two strings is the only change.

---

## 7. Home

Order stays: Hero → Statement (Why HEAL + supplies card) → What we do → Brand logos → Heal365 → Lifecycle → Who we are → Shop.

- **Supplies card** (in Statement): use Ahmed's wording more closely: "Many hospitals throw away supplies that are still in date, from patient monitoring to surgical. We buy them and send them to facilities in developing countries that lack the capital to buy new." CTA "Sell your supplies" → `/asset-disposition#supplies`.
- **Heal365 band**: §3.2.
- **Hero**: no change. Confirm the hero has no eyebrow labels in the SSR HTML.

---

## 8. Legal

`src/content/legal.ts`
- Privacy, new section "Heal365 accounts" (after "Data on equipment we receive"): "If your hospital uses Heal365, we hold the details needed to run your account: your name, work email, role, and a record of sign-ins and actions in the portal. Heal365 holds equipment records only and is not designed to hold patient information. Your hospital's admin controls who has access."
- Terms, new section "Trademarks" (before "Limitation of liability"): "Manufacturer names and logos on this site belong to their owners. We show them only to identify equipment we buy, sell or service. HEAL is not affiliated with or endorsed by these manufacturers unless we say so."
- Bump "Last updated". Keep the HANDOFF flag that Ahmed or a lawyer reviews both pages.

---

## 9. Numbering check
Grep the built HTML of every route for visible list indexes (`>01<`, `>02<`, `01 ·`, `Step 1`). There must be none, including `/equipment-planning`. Report the grep in HANDOFF.

---

## 10. SEO

### 10.1 Metadata (`src/content/seo.ts`)
Add `/heal365` to `RouteKey`. Titles use the "%s | Heal Med LLC" template.

| Route | Title | Description |
|---|---|---|
| `/` (absolute) | HEAL · Medical Equipment Disposition, Service and Planning | We buy, service and responsibly retire hospital equipment and in-date supplies, nationwide from Sacramento, California. Engineer-led, fair value, every device on the record. |
| `/equipment-planning` | Medical Equipment Planning and Capital Planning | Consultation, capital planning and asset management for hospitals and clinics, led by a biomedical engineer. |
| `/asset-disposition` | Sell Used Medical Equipment and In-Date Supplies | We recover the value of hospital assets. Fair offers for surplus medical and imaging equipment and in-date supplies, with removal, data wiping and paperwork handled. |
| `/service` | Biomedical Equipment Service, Nationwide | Installation, repair, preventive maintenance, calibration and technicians on demand for hospitals and clinics across the US, plus budget-friendly rural service. |
| `/service/professional-services` | Medical Equipment Installation, Relocation and Technicians on Demand | Installation, de-installation and relocation of medical equipment, plus biomedical technicians for short-term cover and projects, nationwide. |
| `/service/biomedical-equipment-management` | Biomedical Equipment Repair, Preventive Maintenance and Calibration | Repair, preventive maintenance, calibration and safety testing for ventilators, monitors and clinical equipment, with records for every job. Nationwide. |
| `/service/rural-healthcare` | Affordable Biomedical Service for Rural Hospitals and Clinics | Budget-friendly equipment repair, maintenance and refurbished equipment for critical access hospitals and rural clinics. Free first conversation. |
| `/heal365` | Heal365 · Hospital Equipment Disposition Portal | Heal365 is HEAL's client portal: track every device from pickup to its next home, with custody records, certificates of data sanitization and pickup manifests. |
| `/about` | About HEAL | We help hospitals and healthcare facilities retire surplus and in-date equipment, making sure it is reused, resold or recycled responsibly. Run by a biomedical engineer. |
| `/shop` | Used Medical Equipment Parts, Cables and Batteries | Tested medical equipment parts, cables and batteries from HEAL. Browse our eBay and DOTmed listings or ask us to check stock. |

Keep descriptions under 160 characters; trim if the test flags them.

### 10.2 Structured data (`src/lib/jsonld.ts`)
- `localBusiness()`: add `areaServed: { "@type": "Country", name: "United States" }`, `knowsAbout: ["medical equipment disposition", "biomedical equipment maintenance", "medical equipment installation", "in-date medical supplies"]`.
- New `service(page)`: `@type: "Service"`, `name`, `serviceType`, `description` (from the overview body), `provider: { "@id": ".../#business" }`, `areaServed` United States, `url`. On `/service` and the three sub-pages, plus Asset Disposition (`serviceType: "Medical equipment buyback"`).
- New `breadcrumbs(items)`: `BreadcrumbList` on every page that has a breadcrumb.
- `faqPage()` on every page with an FAQ (Disposition, Service hub, 3 sub-pages, Heal365).
- `/heal365`: `WebApplication` with `name: "Heal365"`, `applicationCategory: "BusinessApplication"`, `operatingSystem: "Web"`, `url`, `provider` → business. No `offers`.

### 10.3 Old WordPress URLs (`redirects.ts`)
The current WordPress site has these URLs indexed (from its sitemaps). All `permanent: true`:
```
/services            → /service
/services/:path*     → /service
/shop/:path+         → /shop
/product/:path*      → /shop
/product-category/:path* → /shop
/cart                → /shop
/checkout            → /shop
/my-account          → /contact
/my-account/:path*   → /contact
/category/:path*     → /
/hello-world         → /
/wp-admin/:path*     → /
/wp-login.php        → /
/feed                → /
```
(`/`, `/contact`, `/equipment-planning`, `/asset-disposition`, `/shop` keep their paths. Next's default trailing-slash redirect covers `/contact/` etc.)

### 10.4 Preview deployments must not be indexed
`robots.ts` and root metadata: when `process.env.VERCEL_ENV !== "production"`, return `disallow: "/"` and `robots: { index: false, follow: false }`. Production stays indexable. This stops `healmedllc.vercel.app` and preview URLs competing with healmedllc.com.

### 10.5 Sitemap
Include `/heal365`. Add `lastModified` (build date). Priorities: `/` 1, `/asset-disposition` 0.9, service pages 0.8, `/heal365` 0.7, legal 0.2.

### 10.6 On-page
- One `h1` per page. Section titles are `h2`; card titles `h3`.
- Every logo `img`/mask has an accessible name via the sr-only list; every photo has descriptive alt text in `photos.ts`.
- Internal links: Related services block (§4.1), FAQ answers link where noted, footer Service column.

---

## 11. Verification and commit
- `npx tsc --noEmit`, `npx eslint src`, `npx next build` (route count goes 19 → 20 with `/heal365`), `npx vitest run`.
- Update tests: content line lengths for the new copy, service select options (still the three page titles + "Not sure"), SEO description length, JSON-LD presence (`"@type":"Service"` on service routes, `BreadcrumbList`, `WebApplication` on `/heal365`), logo file check (warn), photo usage test covers slots 46 to 51.
- SSR greps: `/heal365` hero and FAQ in HTML; "We recover the value of hospital assets" in `/asset-disposition`; `heal365.healmedllc.com` in the header HTML; no "HEAL 365" anywhere in `.next/server`.
- Commit: `feat: client changes batch 3 (Heal365 page, logo marquee, full service pages, SEO, redirects)`.
- Update `docs/HANDOFF.md`: a "Client changes, 2026-12-06" section with Done / Waiting on the client / Needs Qasim's eyes, in the same format as batch 2.
- **Do not push.** Qasim pushes after his visual pass.

### Still open (render nothing until set)
- HEAL's LinkedIn company page URL (none exists yet)
- Logo SVG files in `public/brands/` (Qasim adds them; names show as text until then)
- Heal365 screenshots in `public/heal365/` (Qasim adds them; photo 27 until then)
- Legal review of privacy and terms (published, flagged in HANDOFF)
