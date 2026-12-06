import type { FaqItem, Lines, PageHeroContent, PhotoId, Point } from "./types";
import { site } from "./site";

/**
 * Heal365 page (batch 3, 2026-12-06). Heal365 is HEAL's client portal,
 * included for every hospital HEAL works with. Copy states only what the
 * portal does (CHANGES-BATCH-3 §3): no user counts, hospital names, uptime,
 * certifications or hosting region.
 */
export const heal365 = {
  hero: {
    breadcrumb: { label: "Heal365" },
    h1: {
      desktop: ["Every device you hand", "us, on the record."],
      mobile: ["Every device", "you hand us,", "on the record."],
    },
    lead: {
      desktop: [
        "Heal365 is HEAL's client portal, included",
        "for every hospital we work with. Sign in to",
        "see each device we collect from you, where",
        "it is, who holds it, and the paperwork",
        "that proves it.",
      ],
      mobile: [
        "Heal365 is HEAL's client portal,",
        "included for every hospital we",
        "work with. Sign in to see each",
        "device we collect from you, where",
        "it is, who holds it, and the",
        "paperwork that proves it.",
      ],
    },
    ctas: [
      { label: "Sign in to Heal365", href: site.heal365.signInUrl, external: true },
      { label: "Request access", href: "#access" },
    ],
  } satisfies PageHeroContent,

  /**
   * Portal screenshots Qasim captures from the demo hospital. Until the files
   * exist in /public/heal365/, the hero shows `fallbackPhoto` and the Home band
   * stays text-only.
   */
  screenshots: {
    overview: { src: "/heal365/overview.webp", width: 2400, height: 1350 },
    device: { src: "/heal365/device.webp" },
    alt: "Heal365 overview showing a hospital's devices, pickups and certificates",
    deviceAlt: "Heal365 device page with its custody log and documents",
    fallbackPhoto: "27" as PhotoId,
  },

  features: {
    eyebrow: "What you see",
    h2: {
      desktop: ["Your equipment, from pickup", "to its next home."],
      mobile: ["Your equipment,", "from pickup to its", "next home."],
    } satisfies Lines,
    items: [
      {
        title: "Every device in one place",
        body: {
          desktop: [
            "Search any device by tag, serial number or",
            "your own asset ID. See its status and",
            "where it is today.",
          ],
        },
      },
      {
        title: "A custody log for each device",
        body: {
          desktop: [
            "Every handoff is recorded: who held the",
            "device, when, and the proof. Nothing is",
            "edited after the fact; a correction is a",
            "new entry.",
          ],
        },
      },
      {
        title: "Paperwork, ready for an audit",
        body: {
          desktop: [
            "Certificates of data sanitization, pickup",
            "manifests and bills of sale sit beside the",
            "device they cover, ready to download.",
          ],
        },
      },
      {
        title: "Pickups without the back-and-forth",
        body: {
          desktop: [
            "Upload a spreadsheet or add devices one",
            "by one. We confirm a pickup window and it",
            "shows on the request.",
          ],
        },
      },
      {
        title: "Access for your whole team",
        body: {
          desktop: [
            "Invite colleagues as admins, members or",
            "viewers. Finance can see the numbers",
            "without changing anything.",
          ],
        },
      },
      {
        title: "What needs attention",
        body: {
          desktop: [
            "Overdue pickups, devices waiting on a data",
            "wipe and missing certificates are flagged",
            "on your overview.",
          ],
        },
      },
    ] satisfies readonly Point[],
  },

  howItWorks: {
    eyebrow: "How it works",
    h2: { desktop: ["The record starts at", "your first pickup."] } satisfies Lines,
    steps: [
      {
        title: "We set you up",
        body: { desktop: ["We add your hospital and facilities,", "and invite your team."] },
      },
      {
        title: "You request a pickup",
        body: { desktop: ["Send the list through Heal365.", "We confirm the window."] },
      },
      {
        title: "We tag every device",
        body: {
          desktop: ["Each device gets a label, so it can be", "traced from your floor onward."],
        },
      },
      {
        title: "Every step is recorded",
        body: {
          desktop: [
            "Collection, receipt, data wipe and the",
            "final outcome each add an entry with",
            "proof.",
          ],
        },
      },
      {
        title: "You download the proof",
        body: { desktop: ["Certificates and documents appear as", "each device moves."] },
      },
    ] satisfies readonly Point[],
  },

  security: {
    eyebrow: "Security",
    h2: { desktop: ["Device records only.", "Never patient data."] } satisfies Lines,
    body: {
      desktop: [
        "Heal365 holds equipment records, not",
        "patient information. Each hospital sees",
        "only its own devices, and every sign-in",
        "can be protected with a second step.",
      ],
    } satisfies Lines,
    list: [
      "No patient data stored",
      "Each hospital's records kept separate",
      "Two-step sign-in",
      "Append-only custody log",
    ],
  },

  access: {
    id: "access",
    eyebrow: "Request access",
    h2: {
      desktop: ["Working with HEAL? Get", "your hospital set up."],
      mobile: ["Working with HEAL?", "Get your hospital", "set up."],
    } satisfies Lines,
    lead: {
      desktop: [
        "Heal365 is included for every hospital we",
        "work with, at no extra cost. Tell us who",
        "you are and we'll set up your account.",
      ],
      mobile: [
        "Heal365 is included for every",
        "hospital we work with, at no extra",
        "cost. Tell us who you are and",
        "we'll set up your account.",
      ],
    } satisfies Lines,
    signIn: { lead: "Already have an account?", label: "Sign in" },
  },

  faq: {
    id: "heal365-faq",
    eyebrow: "FAQ",
    h2: { desktop: ["Questions about Heal365."] } satisfies Lines,
    items: [
      {
        question: "Who can use Heal365?",
        answer: {
          desktop: [
            "Every hospital, health system and facility",
            "that works with HEAL. Each one gets its",
            "own account.",
          ],
        },
      },
      {
        question: "Does Heal365 cost extra?",
        answer: { desktop: ["No. It's included for every hospital", "we work with."] },
      },
      {
        question: "What documents can I download?",
        answer: {
          desktop: [
            "Certificates of data sanitization, pickup",
            "manifests and bills of sale, each attached",
            "to the device it covers.",
          ],
        },
      },
      {
        question: "Does Heal365 store patient information?",
        answer: {
          desktop: [
            "No. It holds equipment records only.",
            "Photos are checked for patient labels",
            "before they are uploaded.",
          ],
        },
      },
      {
        question: "Can more than one person from our hospital use it?",
        answer: {
          desktop: ["Yes. Your admin can invite colleagues as", "admins, members or viewers."],
        },
      },
      {
        question: "How do I sign in?",
        answer: {
          desktop: [
            "Go to heal365.healmedllc.com and use the",
            "email your hospital admin or HEAL invited.",
          ],
        },
        link: { label: "Sign in to Heal365", href: site.heal365.signInUrl, external: true },
      },
    ] satisfies readonly FaqItem[],
  },
} as const;
