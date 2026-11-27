import type { Lines, PageHeroContent, Pending, PhotoId, Point, Tile } from "./types";

export type FaqItem = { question: string; answer: Pending<Lines> };

export const disposition = {
  hero: {
    breadcrumb: { label: "Asset Disposition" },
    h1: {
      desktop: ["We buy medical", "equipment."],
      mobile: ["We buy", "medical", "equipment."],
    },
    lead: {
      desktop: [
        "Closing, upgrading or clearing space? Get a",
        "fair offer for surplus equipment and",
        "in-date supplies. We handle the rest.",
      ],
      mobile: [
        "Closing, upgrading or clearing",
        "space? Get a fair offer for surplus",
        "equipment and in-date supplies,",
        "and let us handle the rest.",
      ],
    },
    ctas: [
      { label: "Get an offer", href: "#offer" },
      { label: "See what we buy", href: "#buy" },
    ],
    photo: "18",
  } satisfies PageHeroContent,

  whatWeBuy: {
    id: "buy",
    eyebrow: "What we buy",
    h2: {
      desktop: ["Working or not, most hospital", "equipment has value."],
      mobile: ["Working or not,", "most hospital", "equipment has value."],
    } satisfies Lines,
    note: { desktop: ["Don't see your equipment?", "Send us the list anyway."] } satisfies Lines,
    noteCta: { label: "Send your list", href: "#offer" },
    /** Client call, 2026-11-28: four categories replace the equipment list. */
    tiles: [
      { title: "Medical equipment", photo: "04", href: "#offer" },
      { title: "Imaging equipment", photo: "24", href: "#offer" },
      { title: "In-date patient monitoring supplies", photo: "21", href: "#offer" },
      { title: "In-date surgical supplies", photo: "25", href: "#offer" },
    ] satisfies readonly Tile[],
  },

  howItWorks: {
    eyebrow: "How it works",
    h2: { desktop: ["Four steps, one partner."] } satisfies Lines,
    steps: [
      {
        title: "Send your list",
        body: { desktop: ["Make, model, quantity and a few", "photos. A spreadsheet is fine."] },
      },
      {
        title: "Get an offer",
        body: { desktop: ["We review condition and market", "value and send a fair offer."] },
      },
      {
        title: "We remove and decommission",
        // [confirm logistics] Draft: "Pickup scheduled around your team;
        // data-bearing devices wiped." Renders title only until confirmed.
        body: null,
      },
      {
        title: "Get paid",
        // [confirm terms] Draft: "Payment once equipment is collected."
        body: null,
      },
    ] satisfies readonly (Omit<Point, "body"> & { body: Pending<Lines> })[],
  },

  whySell: {
    eyebrow: "Why sell to HEAL",
    h2: {
      desktop: ["Fair offers from someone", "who knows the equipment."],
      mobile: ["Fair offers from", "someone who knows", "the equipment."],
    } satisfies Lines,
    /** `null` = [confirm], renders nothing. */
    cards: [
      {
        title: "Engineer-assessed value",
        body: { desktop: ["Offers based on real condition,", "not a blanket scrap price."] },
      },
      {
        title: "One partner, start to finish",
        body: { desktop: ["Assessment, removal, data wiping", "and resale handled together."] },
      },
      {
        title: "Responsible by default",
        body: { desktop: ["What cannot be reused is", "recycled responsibly."] },
      },
      // [confirm documents] "Paperwork for your records · Documentation of
      // what left your facility." Hidden until the documents are confirmed.
      null,
    ] satisfies readonly (Point | null)[],
  },

  offer: {
    id: "offer",
    eyebrow: "Get an offer",
    h2: { desktop: ["Tell us what you have."] } satisfies Lines,
    lead: {
      desktop: [
        "A list and a few photos is enough to start.",
        "We reply by email with next steps.",
      ],
      mobile: [
        "A list and a few photos is enough",
        "to start. We reply by email with",
        "next steps.",
      ],
    } satisfies Lines,
    photo: "27" as PhotoId,
  },

  faq: {
    eyebrow: "FAQ",
    h2: { desktop: ["Questions sellers ask."] } satisfies Lines,
    /**
     * Answers written for the site (Qasim, 2026-11-18) without unconfirmed
     * specifics: no wipe standard, no service radius, no lot minimums.
     * Ahmed to confirm. Items whose answer is `null` render nothing.
     */
    items: [
      {
        question: "Do you buy equipment that doesn't work?",
        answer: {
          desktop: [
            "Often, yes. Equipment that no longer works",
            "can still have value in its parts. Tell us",
            "the make, model and what's wrong, and we'll",
            "let you know what we can offer.",
          ],
        },
      },
      {
        question: "Do you buy single items or only full lots?",
        answer: {
          desktop: [
            "Send us what you have, whether it's one",
            "device or a full floor. We review every",
            "list and reply with what we can offer.",
          ],
        },
      },
      {
        question: "How do you handle patient data?",
        answer: {
          desktop: [
            "Data-bearing devices are wiped before",
            "they leave our hands. Ask us about the",
            "process if you need it for your records.",
          ],
        },
      },
      {
        question: "Where do you operate?",
        answer: {
          desktop: [
            "We're based in Sacramento, California,",
            "and work with facilities nationwide.",
            "Tell us where your equipment is.",
          ],
        },
      },
      {
        question: "What do I need to send to get an offer?",
        answer: {
          desktop: [
            "A list with make, model and quantity, plus",
            "a few photos if you have them. A",
            "spreadsheet is fine. We reply by email",
            "with next steps.",
          ],
        },
      },
    ] satisfies readonly FaqItem[],
  },
} as const;
