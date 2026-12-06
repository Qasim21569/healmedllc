import type { Cta, Lines, PhotoId, Point, Tile } from "./types";
import { site } from "./site";

export type HeroService = {
  title: string;
  summary: Lines;
  href: string;
  photo: PhotoId;
};

export const home = {
  hero: {
    h1: {
      desktop: ["Providing a second", "life to your asset."],
      mobile: ["Providing a", "second life to", "your asset."],
    } satisfies Lines,
    lead: {
      desktop: [
        "We plan, buy, service and responsibly retire",
        "hospital equipment, so your capital keeps",
        "working and nothing useful goes to waste.",
      ],
      mobile: [
        "We plan, buy, service and responsibly",
        "retire hospital equipment, so your",
        "capital keeps working and nothing",
        "useful goes to waste.",
      ],
    } satisfies Lines,
    ctas: [
      { label: "Sell your equipment", href: "/asset-disposition" },
      { label: "Browse inventory", href: "/shop" },
    ] satisfies readonly Cta[],
    /**
     * "Services split" (Qasim, 2026-11-18): three tall photo cards under the
     * h1. The hovered card widens and shows its summary; each opens its page.
     */
    services: [
      {
        title: "Equipment Planning",
        summary: { desktop: ["Consultation, capital planning", "and asset management."] },
        href: "/equipment-planning",
        photo: "14",
      },
      {
        title: "Asset Disposition",
        summary: { desktop: ["We buy surplus and retired", "equipment at a fair value."] },
        href: "/asset-disposition",
        photo: "18",
      },
      {
        title: "Service",
        summary: {
          desktop: ["Professional services, equipment", "management and rural healthcare."],
        },
        href: "/service",
        photo: "28",
      },
    ] satisfies readonly HeroService[],
  },

  statement: {
    eyebrow: "Why HEAL",
    text: {
      desktop: [
        "Hospitals retire equipment",
        "every day. Most of it still",
        "has years of good work left.",
        "We find it a second life, and",
        "give its owners back value",
        "they thought was gone.",
      ],
      mobile: [
        "Hospitals retire",
        "equipment every day.",
        "Most of it still has",
        "years of good work",
        "left. We find it a",
        "second life, and give",
        "its owners back value",
        "they thought was gone.",
      ],
    } satisfies Lines,
    points: [
      {
        title: "Engineer-led",
        body: { desktop: ["Every device is assessed by", "a biomedical engineer."] },
      },
      {
        title: "Fair value",
        body: { desktop: ["Offers based on real condition", "and market price."] },
      },
      {
        title: "Data protected",
        body: { desktop: ["Data-bearing devices are wiped", "before they move on."] },
      },
      {
        title: "Less waste",
        body: { desktop: ["What cannot be reused is", "recycled responsibly."] },
      },
    ] satisfies readonly Point[],
    /** In-date supplies (batch 3: Ahmed's wording, CTA to the Disposition section). */
    supplies: {
      eyebrow: "In-date supplies",
      text: {
        desktop: [
          "Many hospitals throw away supplies that are",
          "still in date, from patient monitoring to",
          "surgical. We buy them and send them to",
          "facilities in developing countries that",
          "lack the capital to buy new.",
        ],
        mobile: [
          "Many hospitals throw away",
          "supplies that are still in date,",
          "from patient monitoring to",
          "surgical. We buy them and send",
          "them to facilities in developing",
          "countries that lack the capital",
          "to buy new.",
        ],
      } satisfies Lines,
      cta: { label: "Sell your supplies", href: "/asset-disposition#supplies" } satisfies Cta,
    },
  },

  whatWeDo: {
    eyebrow: "What we do",
    h2: {
      desktop: ["Plan it, sell it, service it."],
      mobile: ["Plan it, sell it,", "service it."],
    } satisfies Lines,
    rows: [
      {
        title: {
          desktop: ["Equipment Planning"],
          mobile: ["Equipment", "Planning"],
        } satisfies Lines,
        chips: ["Consultation", "Capital planning", "Asset management"],
        href: "/equipment-planning",
        photo: "03" as PhotoId,
      },
      {
        title: { desktop: ["Asset Disposition"], mobile: ["Asset", "Disposition"] } satisfies Lines,
        chips: ["What we buy", "Fair dollar value", "Get an offer"],
        href: "/asset-disposition",
        photo: "17" as PhotoId,
      },
      {
        title: { desktop: ["Service"] } satisfies Lines,
        chips: ["Professional services", "Equipment management", "Rural healthcare"],
        href: "/service",
        photo: "39" as PhotoId,
      },
    ],
    /** Accessible label for a row's link (the title is read first). */
    openLabel: "Open",
  },

  /**
   * Heal365 band (batch 3, 2026-12-06), in the old "We buy" slot. Shows the
   * device screenshot on the right once /public/heal365/device.webp exists.
   */
  heal365: {
    eyebrow: "Client portal",
    wordmark: "Heal365",
    h2: { desktop: ["Every device,", "on the record."] } satisfies Lines,
    body: {
      desktop: [
        "Every hospital we work with gets Heal365,",
        "included. Track each device: where it is,",
        "who holds it, and the certificates that",
        "prove it.",
      ],
      mobile: [
        "Every hospital we work with gets",
        "Heal365, included. Track each",
        "device: where it is, who holds it,",
        "and the certificates that prove it.",
      ],
    } satisfies Lines,
    ctas: [
      { label: "See how Heal365 works", href: "/heal365" },
      { label: "Client sign in", href: site.heal365.signInUrl, external: true },
    ] satisfies readonly Cta[],
  },

  lifecycle: {
    eyebrow: "The lifecycle",
    h2: {
      desktop: ["From your floor to its next home."],
      mobile: ["From your floor to", "its next home."],
    } satisfies Lines,
    steps: [
      {
        title: "Assess",
        body: { desktop: ["You send your list. We review", "it and make a fair offer."] },
      },
      {
        title: "Decommission",
        body: { desktop: ["Safe removal, with data-bearing", "devices wiped."] },
      },
      {
        title: "Inspect and restore",
        body: { desktop: ["A biomedical engineer tests", "and repairs every device."] },
      },
      {
        title: "Second life",
        body: { desktop: ["Redeployed, resold or", "responsibly recycled."] },
      },
    ] satisfies readonly Point[],
  },

  whoWeAre: {
    eyebrow: "Who we are",
    h2: { desktop: ["Run by a", "biomedical engineer."] } satisfies Lines,
    body: {
      desktop: [
        "Every device we buy or service is checked",
        "by someone who has spent a career keeping",
        "hospital equipment running. Honest",
        "assessments, fair offers, equipment that",
        "works when it reaches its next home.",
      ],
    } satisfies Lines,
    list: [
      "Engineer-led inspection",
      "Fair, transparent value",
      "Data protection built in",
      "Less waste, longer life",
    ],
    cta: { label: "Our story", href: "/about#story" } satisfies Cta,
  },

  shop: {
    eyebrow: "Shop",
    h2: {
      desktop: ["Tested equipment, parts", "and accessories."],
      mobile: ["Tested equipment,", "parts and", "accessories."],
    } satisfies Lines,
    storeLabels: { ebay: "Shop on eBay", dotmed: "Shop on DOTmed" },
    tiles: [
      { title: "Cables", photo: "11", href: "/shop#cables" },
      { title: "Parts", photo: "12", href: "/shop#parts" },
      { title: "Batteries", photo: "13", href: "/shop#batteries" },
    ] satisfies readonly Tile[],
  },
} as const;
