import type { Cta, Lines, Pending } from "./types";

/**
 * Global content: brand, contact details, navigation, header and footer.
 * `null` = waiting on Ahmed (OPEN-QUESTIONS.md). Null values render nothing.
 */

/**
 * Store links (batch 3, 2026-12-06): Ahmed's links, used as supplied. If
 * HEAL's public store URLs appear later, swapping these two strings is the
 * only change. They stay out of JSON-LD `sameAs` (not public profiles).
 */
const stores = {
  ebay: "https://www.ebay.com/sh/lst/active",
  dotmed: "https://www.dotmed.com/users/my/listings.html",
};

/** Heal365, HEAL's client portal (one word, as in the portal's own UI). */
const heal365 = {
  name: "Heal365",
  url: "https://heal365.healmedllc.com",
  signInUrl: "https://heal365.healmedllc.com/sign-in",
};

const social: { linkedin: Pending<string>; instagram: Pending<string> } = {
  linkedin: null, // [need] no public HEAL company page exists yet
  instagram: null, // [need] Instagram URL
};

export const site = {
  brand: "HEAL",
  legalName: "Heal Med LLC",
  brandLine: "Providing a second life to your asset.",
  url: "https://healmedllc.com",

  /** The logo itself is the inline <Logo> (vector, from public/brand/healmedllc-sg.svg). */
  logo: {
    alt: "HEAL home",
  },

  contact: {
    phone: "(347) 837-9746",
    phoneHref: "tel:+13478379746",
    email: "info@healmedllc.com",
    emailHref: "mailto:info@healmedllc.com",
    address: {
      street: "8315 Grandstaff Dr",
      city: "Sacramento",
      region: "CA",
      postalCode: "95823",
      country: "US",
      oneLine: "8315 Grandstaff Dr, Sacramento, CA 95823",
    },
    hours: null as Pending<string>, // [confirm] business hours
  },

  stores,
  social,

  heal365,

  serviceArea: "Nationwide, from Sacramento, California",
  /** Under the brand strip on Asset Disposition only (CHANGES-BATCH-3 §2.3). */
  brandsDisclaimer: {
    desktop: [
      "Brand names and logos belong to their owners",
      "and are shown only to identify equipment we",
      "buy. HEAL is not affiliated with or endorsed",
      "by these manufacturers.",
    ],
  } satisfies Lines,

  /**
   * Brand logo strip. Official files Qasim supplied in /public/brand/
   * (2026-12-06; Mindray is a PNG). Nothing is drawn or traced here. A brand
   * whose file is missing shows its name as text, so the build never breaks.
   */
  brands: {
    label: "Brands we buy",
    items: [
      { name: "Philips", logo: "/brand/heal-brand-philips.svg" },
      { name: "GE HealthCare", logo: "/brand/heal-brand-ge-healthcare.svg" },
      { name: "Mindray", logo: "/brand/heal-brand-mindray.png" },
      { name: "Dräger", logo: "/brand/heal-brand-drager.svg" },
      { name: "Siemens Healthineers", logo: "/brand/heal-brand-siemens-healthineers.svg" },
      { name: "Alcon", logo: "/brand/heal-brand-alcon.svg" },
      { name: "Masimo", logo: "/brand/heal-brand-masimo.svg" },
      { name: "Stryker", logo: "/brand/heal-brand-stryker.svg" },
      { name: "Olympus", logo: "/brand/heal-brand-olympus.svg" },
      { name: "Karl Storz", logo: "/brand/heal-brand-karl-storz.svg" },
    ],
  },

  nav: [
    { label: "Equipment Planning", href: "/equipment-planning" },
    { label: "Asset Disposition", href: "/asset-disposition" },
    { label: "Service", href: "/service" },
    { label: "About", href: "/about" },
    { label: "Shop", href: "/shop" },
    { label: "Contact", href: "/contact" },
  ],

  headerCta: { label: "Sell equipment", href: "/asset-disposition#offer" } satisfies Cta,
  /** Quiet external link before the header button (desktop) and in the menu bar. */
  signIn: { label: "Client sign in", href: heal365.signInUrl },
  /** Extra link in the mobile menu, after the six nav items. */
  menuExtra: { label: "Heal365", href: "/heal365" },

  menu: {
    open: "Open menu",
    close: "Close menu",
  },

  skipLink: "Skip to content",

  footer: {
    cta: {
      h2: {
        desktop: ["Retiring equipment?", "Let's give it a second life."],
        mobile: ["Retiring equipment?", "Let's give it a", "second life."],
      } satisfies Lines,
      ctas: [
        { label: "Request a consultation", href: "/contact" },
        { label: "Call (347) 837-9746", href: "tel:+13478379746" },
      ] satisfies readonly Cta[],
    },
    columns: [
      {
        title: "Services",
        links: [
          { label: "Equipment Planning", href: "/equipment-planning" },
          { label: "Asset Disposition", href: "/asset-disposition" },
          { label: "Service", href: "/service" },
        ],
      },
      {
        title: "Service",
        links: [
          { label: "Professional services", href: "/service/professional-services" },
          {
            label: "Biomedical equipment management",
            href: "/service/biomedical-equipment-management",
          },
          { label: "Rural healthcare", href: "/service/rural-healthcare" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Our story", href: "/about#story" },
          { label: "Team", href: "/about#team" },
          { label: "Careers", href: "/about#careers" },
          { label: "Heal365", href: "/heal365" },
        ],
      },
      {
        title: "Shop",
        links: [
          { label: "Cables", href: "/shop#cables" },
          { label: "Parts", href: "/shop#parts" },
          { label: "Batteries", href: "/shop#batteries" },
          ...(stores.ebay ? [{ label: "eBay store", href: stores.ebay, external: true }] : []),
          ...(stores.dotmed
            ? [{ label: "DOTmed store", href: stores.dotmed, external: true }]
            : []),
        ] as Cta[],
      },
    ],
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ] satisfies readonly Cta[],
    socialLabels: { linkedin: "LinkedIn", instagram: "Instagram" },
    serving: "Serving hospitals and healthcare facilities nationwide.",
    wordmark: "HEAL",
  },
} as const;

/** Store CTAs, only for stores whose URL is confirmed. */
export function storeCtas(labels: { ebay: string; dotmed: string }): Cta[] {
  const out: Cta[] = [];
  if (site.stores.ebay) out.push({ label: labels.ebay, href: site.stores.ebay, external: true });
  if (site.stores.dotmed)
    out.push({ label: labels.dotmed, href: site.stores.dotmed, external: true });
  return out;
}
