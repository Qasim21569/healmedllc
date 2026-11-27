import type { Cta, Lines, PageHeroContent, Pending, PhotoId } from "./types";

/**
 * Service (rebuilt from the client call, 2026-11-28). `/service` is a hub for
 * three categories, each with its own page under /service/<slug>. Service is
 * nationwide. Structure follows enbiocorp.com (equipment management) and
 * cure-us.com (rural healthcare); copy avoids unconfirmed specifics (no
 * prices, certifications, response times or counts).
 */

export type ServiceSlug =
  "professional-services" | "biomedical-equipment-management" | "rural-healthcare";

export type ServiceItem = { title: string; body: Lines };

export type ServiceCard = {
  title: string;
  body: Lines;
  /** Mono spec line, `null` until confirmed. */
  spec: Pending<string>;
  photo: PhotoId;
};

export type ProofItem = { title: string; body: Lines; photo: PhotoId };

export type ServicePage = {
  slug: ServiceSlug;
  /** Card title on the hub, and the option in the service request form. */
  title: string;
  summary: Lines;
  cardPhoto: PhotoId;
  hero: PageHeroContent;
  included: { eyebrow: string; h2: Lines; items: readonly ServiceItem[] };
  steps: { eyebrow: string; h2: Lines; items: readonly ServiceItem[] };
};

const parent = { label: "Service", href: "/service" };

const requestCtas = (secondary: string) => [
  { label: "Request service", href: "#request" },
  { label: secondary, href: "#included" },
];

const professional: ServicePage = {
  slug: "professional-services",
  title: "Professional services",
  summary: { desktop: ["Installation, de-installation and", "technicians on demand."] },
  cardPhoto: "03",
  hero: {
    breadcrumb: { parent, label: "Professional services" },
    h1: {
      desktop: ["Professional services", "for your equipment."],
      mobile: ["Professional", "services for your", "equipment."],
    },
    lead: {
      desktop: [
        "Installation, de-installation and skilled",
        "technicians on demand, wherever your",
        "facility is in the US.",
      ],
      mobile: [
        "Installation, de-installation and",
        "skilled technicians on demand,",
        "wherever your facility is in the US.",
      ],
    },
    ctas: requestCtas("What's included"),
    photo: "42",
  },
  included: {
    eyebrow: "What's included",
    h2: {
      desktop: ["Hands-on help, when", "and where you need it."],
      mobile: ["Hands-on help,", "when and where", "you need it."],
    },
    items: [
      {
        title: "Installation",
        body: {
          desktop: [
            "Delivery, set-up and testing, so new or",
            "refurbished equipment is ready to use.",
          ],
        },
      },
      {
        title: "De-installation",
        body: {
          desktop: [
            "Safe disconnection, removal and packing",
            "when equipment is retired or moved.",
          ],
        },
      },
      {
        title: "Technicians on demand",
        body: {
          desktop: [
            "A biomedical technician for a day, a",
            "project or cover while your team is short.",
          ],
        },
      },
    ],
  },
  steps: {
    eyebrow: "How it works",
    h2: { desktop: ["From a call to", "a job done."] },
    items: [
      {
        title: "Tell us the job",
        body: {
          desktop: ["The equipment, the site and the timing.", "A list or a few photos is enough."],
        },
      },
      {
        title: "We plan it with you",
        body: { desktop: ["Scope, people and schedule agreed", "before anyone arrives."] },
      },
      {
        title: "We do the work",
        body: { desktop: ["On site, with the equipment tested", "before we hand it back."] },
      },
    ],
  },
};

const biomedical: ServicePage = {
  slug: "biomedical-equipment-management",
  title: "Biomedical equipment management",
  summary: { desktop: ["Service, repair, preventive", "maintenance and calibration."] },
  cardPhoto: "19",
  hero: {
    breadcrumb: { parent, label: "Biomedical equipment management" },
    h1: {
      desktop: ["Biomedical equipment", "management."],
      mobile: ["Biomedical", "equipment", "management."],
    },
    lead: {
      desktop: [
        "Service, repair, preventive maintenance",
        "and calibration for ventilators and the",
        "rest of your clinical equipment.",
      ],
      mobile: [
        "Service, repair, preventive",
        "maintenance and calibration for",
        "ventilators and the rest of your",
        "clinical equipment.",
      ],
    },
    ctas: requestCtas("What's included"),
    photo: "43",
  },
  included: {
    eyebrow: "What's included",
    h2: {
      desktop: ["Everything it takes to keep", "equipment safe and in use."],
      mobile: ["Everything it takes", "to keep equipment", "safe and in use."],
    },
    items: [
      {
        title: "Service and repair",
        body: {
          desktop: ["Fault finding and corrective repair", "to get devices back on the floor."],
        },
      },
      {
        title: "Preventive maintenance",
        body: { desktop: ["Scheduled checks that catch problems", "before they become downtime."] },
      },
      {
        title: "Calibration",
        body: { desktop: ["Correcting drift so readings and", "outputs stay accurate."] },
      },
      {
        title: "Performance testing",
        body: {
          desktop: [
            "Verification against manufacturer specs",
            "before equipment goes back into use.",
          ],
        },
      },
    ],
  },
  steps: {
    eyebrow: "Why HEAL",
    h2: { desktop: ["A direct line to", "the engineer."] },
    items: [
      {
        title: "Engineer-led",
        body: { desktop: ["Every job is done or checked by a", "biomedical engineer."] },
      },
      {
        title: "Nationwide",
        body: { desktop: ["Service for hospitals, clinics and", "labs across the US."] },
      },
      {
        title: "Straight answers",
        body: { desktop: ["Repair or replace, we tell you", "plainly and explain why."] },
      },
    ],
  },
};

const rural: ServicePage = {
  slug: "rural-healthcare",
  title: "Rural healthcare",
  summary: { desktop: ["Budget-friendly service for", "facilities on a tight budget."] },
  cardPhoto: "45",
  hero: {
    breadcrumb: { parent, label: "Rural healthcare" },
    h1: {
      desktop: ["Rural healthcare,", "on a tight budget."],
      mobile: ["Rural healthcare,", "on a tight", "budget."],
    },
    lead: {
      desktop: [
        "Budget-friendly service for rural hospitals",
        "and clinics that need equipment working",
        "without big-system contracts.",
      ],
      mobile: [
        "Budget-friendly service for rural",
        "hospitals and clinics that need",
        "equipment working without",
        "big-system contracts.",
      ],
    },
    ctas: requestCtas("What we offer"),
    photo: "44",
  },
  included: {
    eyebrow: "What we offer",
    h2: {
      desktop: ["Service sized to your", "facility and budget."],
      mobile: ["Service sized to", "your facility", "and budget."],
    },
    items: [
      {
        title: "Pay for what you need",
        body: {
          desktop: ["Service when you need it, without a", "contract built for a large system."],
        },
      },
      {
        title: "Preventive maintenance",
        body: {
          desktop: ["Planned visits that keep equipment", "running and avoid costly breakdowns."],
        },
      },
      {
        title: "Refurbished equipment",
        body: { desktop: ["Tested, refurbished equipment when", "new is out of reach."] },
      },
      {
        title: "Value from idle equipment",
        body: { desktop: ["We buy equipment you no longer use,", "so it can fund what you need."] },
      },
    ],
  },
  steps: {
    eyebrow: "How it works",
    h2: { desktop: ["Start with a", "conversation."] },
    items: [
      {
        title: "Talk to us",
        body: { desktop: ["Tell us what you have and what", "your budget looks like."] },
      },
      {
        title: "Get a plan",
        body: { desktop: ["We suggest the service that fits,", "and what can wait."] },
      },
      {
        title: "Keep running",
        body: { desktop: ["We service your equipment on a", "schedule that works for you."] },
      },
    ],
  },
};

export const service = {
  hero: {
    breadcrumb: { label: "Service" },
    h1: {
      desktop: ["Biomedical service that", "keeps equipment working."],
      mobile: ["Biomedical", "service that", "keeps equipment", "working."],
    },
    lead: {
      desktop: [
        "Professional services, equipment",
        "management and budget-friendly rural",
        "care, for facilities nationwide.",
      ],
    },
    ctas: [
      { label: "Request service", href: "#request" },
      { label: "Our services", href: "#services" },
    ],
    photo: "28",
  } satisfies PageHeroContent,

  categories: {
    id: "services",
    eyebrow: "Our services",
    h2: {
      desktop: ["Three ways we keep", "equipment working."],
      mobile: ["Three ways we", "keep equipment", "working."],
    } satisfies Lines,
    more: "Learn more",
    pages: [professional, biomedical, rural] as const satisfies readonly ServicePage[],
  },

  /** Biomedical equipment management page: the equipment families we service. */
  equipment: {
    id: "equipment",
    eyebrow: "Equipment we service",
    h2: {
      desktop: ["Ventilators, ultrasound,", "histology and more."],
      mobile: ["Ventilators,", "ultrasound, histology", "and more."],
    } satisfies Lines,
    cards: [
      {
        title: "Ventilators",
        body: {
          desktop: [
            "Diagnostics, repair and performance",
            "verification, so units go back on the",
            "floor with confidence.",
          ],
        },
        spec: null, // [confirm] Respiratory · ICU · Transport
        photo: "29",
      },
      {
        title: "Ultrasound",
        body: {
          desktop: [
            "System and probe troubleshooting and",
            "repair for imaging teams who can't",
            "wait on downtime.",
          ],
        },
        spec: null, // [confirm] Cart · Portable · Probes
        photo: "30",
      },
      {
        title: "Histology",
        body: { desktop: ["Service for the instruments behind", "the lab's daily work."] },
        spec: null, // [confirm] Microtomes · Processors · Embedding
        photo: "31",
      },
    ] satisfies readonly ServiceCard[],
    banner: {
      title: "Other equipment?",
      body: { desktop: ["Have equipment we didn't list? Ask us."] } satisfies Lines,
      cta: { label: "Ask us", href: "/contact" } satisfies Cta,
    },
  },

  /**
   * Professional services page: proof of work (client call, 2026-11-28).
   * `null` until HEAL supplies real project photos and descriptions; the
   * section renders nothing until then. No invented examples (rule 12).
   */
  proofOfWork: null as Pending<{ eyebrow: string; h2: Lines; items: readonly ProofItem[] }>,

  howWeHelp: {
    eyebrow: "How we help",
    h2: {
      desktop: ["From a fault today to", "fewer faults next year."],
      mobile: ["From a fault today", "to fewer faults", "next year."],
    } satisfies Lines,
    rows: [
      {
        title: "Repair",
        // [confirm on-site] Draft: "Fault finding and fixes, on site or in our shop."
        body: { desktop: ["Fault finding and fixes."] },
      },
      {
        title: "Preventive maintenance",
        body: { desktop: ["Scheduled checks that catch", "problems early."] },
      },
      {
        title: "Calibration and testing",
        body: {
          desktop: [
            "Verification against manufacturer specs",
            "before equipment goes back into use.",
          ],
        },
      },
      {
        title: "Technical support",
        body: { desktop: ["A direct line to the engineer,", "not a call center."] },
      },
    ] satisfies readonly ServiceItem[],
  },

  request: {
    id: "request",
    eyebrow: "Service request",
    h2: { desktop: ["Something down? Tell us."] } satisfies Lines,
    lead: {
      desktop: [
        "The make, model and what's happening is",
        "enough to start. For urgent issues, call",
        "(347) 837-9746.",
      ],
    } satisfies Lines,
  },
} as const;

export function getServicePage(slug: ServiceSlug): ServicePage {
  return service.categories.pages.find((p) => p.slug === slug)!;
}
