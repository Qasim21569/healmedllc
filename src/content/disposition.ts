import type { FaqItem, Lines, PageHeroContent, Pending, PhotoId, Point, Tile } from "./types";

export const disposition = {
  hero: {
    breadcrumb: { label: "Asset Disposition" },
    h1: {
      desktop: ["We recover the value", "of hospital assets."],
      mobile: ["We recover", "the value of", "hospital assets."],
    },
    lead: {
      desktop: [
        "We buy surplus and retired medical",
        "equipment, imaging systems and in-date",
        "supplies, at a fair value. We handle the",
        "removal and the paperwork.",
      ],
      mobile: [
        "We buy surplus and retired",
        "medical equipment, imaging",
        "systems and in-date supplies, at",
        "a fair value. We handle the",
        "removal and the paperwork.",
      ],
    },
    ctas: [
      { label: "Get an offer", href: "#offer" },
      { label: "See what we buy", href: "#buy" },
    ],
    photo: "52",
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
    /**
     * Client call, 2026-11-28: four categories replace the equipment list.
     * Batch 3: a one-line caption and an anchor id per tile.
     */
    tiles: [
      {
        id: "equipment",
        title: "Medical equipment",
        caption: { desktop: ["Surplus and retired clinical equipment,", "working or not."] },
        photo: "04",
        href: "#offer",
      },
      {
        id: "imaging",
        title: "Imaging equipment",
        caption: {
          desktop: ["Imaging systems and their parts, from", "single units to full rooms."],
        },
        photo: "24",
        href: "#offer",
      },
      {
        id: "monitoring-supplies",
        title: "In-date patient monitoring supplies",
        caption: { desktop: ["Unopened supplies that are still", "in date."] },
        photo: "21",
        href: "#offer",
      },
      {
        id: "surgical-supplies",
        title: "In-date surgical supplies",
        caption: { desktop: ["Unopened surgical supplies that are", "still in date."] },
        photo: "25",
        href: "#offer",
      },
    ] satisfies readonly (Tile & { id: string; caption: Lines })[],
  },

  /** Batch 3 (§5): why HEAL buys in-date supplies, and what qualifies. */
  supplies: {
    id: "supplies",
    eyebrow: "In-date supplies",
    h2: {
      desktop: ["Good supplies shouldn't end", "up in the trash."],
      mobile: ["Good supplies", "shouldn't end up", "in the trash."],
    } satisfies Lines,
    body: {
      desktop: [
        "Many hospitals throw away supplies that are",
        "still in date, from patient monitoring to",
        "surgical. We buy them, and send them to",
        "facilities in developing countries that",
        "lack the capital to buy new. Your surplus is",
        "put to use, and you recover part of what",
        "it cost.",
      ],
      mobile: [
        "Many hospitals throw away",
        "supplies that are still in date,",
        "from patient monitoring to",
        "surgical. We buy them, and send",
        "them to facilities in developing",
        "countries that lack the capital to",
        "buy new. Your surplus is put to",
        "use, and you recover part of",
        "what it cost.",
      ],
    } satisfies Lines,
    listLabel: "What we look for",
    list: [
      "Unopened, in original packaging",
      "At least 12 months before expiry",
      "Patient monitoring and surgical supplies",
      "Stored clean and dry, as the label says",
    ],
    note: {
      desktop: ["Shorter dates? Send us the list anyway and", "we'll tell you what we can do."],
    } satisfies Lines,
    cta: { label: "Sell your supplies", href: "#offer" },
    photo: "25" as PhotoId,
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
      {
        title: "Every device on the record",
        body: {
          desktop: [
            "Track pickups, custody and certificates",
            "for each device in Heal365, our client",
            "portal, included when you work with us.",
          ],
        },
        link: { label: "About Heal365", href: "/heal365" },
      },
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
    id: "disposition-faq",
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
        question: "Do you buy in-date medical supplies?",
        answer: {
          desktop: [
            "Yes. We buy unopened patient monitoring",
            "and surgical supplies with at least 12",
            "months before expiry. Shorter dates, send",
            "us the list anyway.",
          ],
        },
      },
      {
        question: "Do you buy imaging equipment?",
        answer: {
          desktop: ["Yes, from single units to full rooms.", "Send us the make, model and age."],
        },
      },
      {
        question: "Can we track our equipment after you collect it?",
        answer: {
          desktop: [
            "Yes. Hospitals that work with us follow",
            "each device in Heal365, our client portal,",
            "including its certificates.",
          ],
        },
        link: { label: "About Heal365", href: "/heal365" },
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
