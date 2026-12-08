import type { Lines } from "./types";

/**
 * Legal pages and 404. Privacy and terms rewritten for an HTM business that
 * buys, services and resells used medical equipment (client call,
 * 2026-11-28), and published at Qasim's instruction. [confirm] Ahmed or a
 * lawyer to review the wording; set `approved: false` to fall back to the
 * holding line.
 */

type LegalSection = { heading: string; body: Lines };

export type LegalPage = {
  breadcrumb: { label: string };
  h1: Lines;
  updated: string | null;
  approved: boolean;
  holding: Lines;
  sections: readonly LegalSection[];
};

const holding: Lines = {
  desktop: ["This page is being updated.", "Questions: info@healmedllc.com"],
};

export const privacy: LegalPage = {
  breadcrumb: { label: "Privacy policy" },
  h1: { desktop: ["Privacy policy"] },
  updated: "Last updated December 6, 2026",
  approved: true, // [confirm] Ahmed or a lawyer to review
  holding,
  sections: [
    {
      heading: "Who we are",
      body: {
        desktop: [
          "This website is operated by Heal Med LLC,",
          "8315 Grandstaff Dr, Sacramento, CA 95823.",
          "We plan, buy, service and resell medical",
          "equipment for healthcare facilities",
          "across the United States.",
        ],
      },
    },
    {
      heading: "What we collect",
      body: {
        desktop: [
          "Details you enter in our forms: your name,",
          "work email, phone, organization and",
          "location. Equipment lists, photos and",
          "files you upload with an offer or service",
          "request. Basic, anonymous analytics about",
          "how the site is used.",
        ],
      },
    },
    {
      heading: "Patient information",
      body: {
        desktop: [
          "Please don't send us patient information.",
          "Our forms are for equipment and business",
          "details only. If a file you send contains",
          "patient data by mistake, tell us and we",
          "will delete it.",
        ],
      },
    },
    {
      heading: "Data on equipment we receive",
      body: {
        desktop: [
          "Devices that can store data are wiped",
          "before they are resold, redeployed or",
          "recycled. Ask us about the process if you",
          "need it for your records.",
        ],
      },
    },
    {
      heading: "Heal365 accounts",
      body: {
        desktop: [
          "If your hospital uses Heal365, we hold the",
          "details needed to run your account: your",
          "name, work email, role, and a record of",
          "sign-ins and actions in the portal. Heal365",
          "holds equipment records only and is not",
          "designed to hold patient information. Your",
          "hospital's admin controls who has access.",
        ],
      },
    },
    {
      heading: "Why we use it",
      body: {
        desktop: [
          "To reply to your request, prepare offers",
          "and quotes, arrange pickup or service, and",
          "keep this website working and secure.",
        ],
      },
    },
    {
      heading: "Who processes it",
      body: {
        desktop: [
          "Our email provider, file storage provider",
          "and spam check provider, only to deliver",
          "your request to us. We do not sell your",
          "information or share it for advertising.",
        ],
      },
    },
    {
      heading: "How long we keep it",
      body: {
        desktop: [
          "Only as long as we need it to handle your",
          "request, complete a sale or service, and",
          "meet our legal and tax obligations.",
        ],
      },
    },
    {
      heading: "Your rights",
      body: {
        desktop: [
          "To see, correct or delete your details,",
          "email info@healmedllc.com. California",
          "residents have rights under the CCPA, and",
          "we will honor them.",
        ],
      },
    },
    {
      heading: "Changes",
      body: {
        desktop: ["We may update this policy. The date at", "the top shows the latest version."],
      },
    },
  ],
};

export const terms: LegalPage = {
  breadcrumb: { label: "Terms of use" },
  h1: { desktop: ["Terms of use"] },
  updated: "Last updated December 6, 2026",
  approved: true, // [confirm] Ahmed or a lawyer to review
  holding,
  sections: [
    {
      heading: "About these terms",
      body: {
        desktop: [
          "These terms cover your use of this",
          "website and the equipment, supplies and",
          "services Heal Med LLC sells or provides,",
          "unless a written agreement says otherwise.",
        ],
      },
    },
    {
      heading: "Information on this site",
      body: {
        desktop: [
          "We keep the information here accurate,",
          "but it is general and may change. It is",
          "not medical or clinical advice.",
        ],
      },
    },
    {
      heading: "Offers for your equipment",
      body: {
        desktop: [
          "Offers are based on the information and",
          "photos you send, and are confirmed in",
          "writing by email. The final value can",
          "change if equipment differs from its",
          "description when we inspect it.",
        ],
      },
    },
    {
      heading: "Used and refurbished equipment",
      body: {
        desktop: [
          "Equipment and supplies we sell are used",
          "or refurbished. Unless a written quote or",
          "listing states a warranty, they are sold",
          "as is, in the condition described in that",
          "quote or listing.",
        ],
      },
    },
    {
      heading: "Your responsibilities as a buyer",
      body: {
        desktop: [
          "You are responsible for making sure",
          "equipment suits its intended use, is",
          "installed and used by qualified staff, and",
          "meets the rules that apply to your",
          "facility.",
        ],
      },
    },
    {
      heading: "Returns",
      body: {
        desktop: [
          "Returns and refunds follow the terms in",
          "your quote or listing. Purchases made on",
          "eBay or DOTmed follow that store's",
          "policies.",
        ],
      },
    },
    {
      heading: "Service work",
      body: {
        desktop: [
          "Service is carried out to the scope agreed",
          "in writing. Your team should confirm",
          "equipment is ready before it goes back",
          "into clinical use.",
        ],
      },
    },
    {
      heading: "Trademarks",
      body: {
        desktop: [
          "Manufacturer names and logos on this site",
          "belong to their owners. We show them only",
          "to identify equipment we buy, sell or",
          "service. HEAL is not affiliated with or",
          "endorsed by these manufacturers unless we",
          "say so.",
        ],
      },
    },
    {
      heading: "Limitation of liability",
      body: {
        desktop: [
          "To the extent the law allows, Heal Med LLC",
          "is not liable for indirect or",
          "consequential losses, and our liability is",
          "limited to the amount paid for the",
          "equipment or service concerned.",
        ],
      },
    },
    {
      heading: "Governing law",
      body: {
        desktop: ["These terms are governed by the laws of", "the State of California."],
      },
    },
    {
      heading: "Contact",
      body: {
        desktop: ["Questions about these terms:", "info@healmedllc.com"],
      },
    },
  ],
};

export const notFound = {
  h1: { desktop: ["This page has", "moved on."] } satisfies Lines,
  lead: {
    desktop: ["The equipment might have found a new", "home. Let's get you back."],
  } satisfies Lines,
  ctas: [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
