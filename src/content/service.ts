import type { Cta, FaqItem, Lines, PageHeroContent, PhotoId } from "./types";

/**
 * Service. `/service` is a hub for three categories, each with its own page
 * under /service/<slug>, nationwide. Batch 3 (2026-12-06) gives every page
 * the full template: overview, included, a page-specific block, how it works,
 * why HEAL, FAQ, related services and the request form. Structure follows
 * enbiocorp.com, carrotmedical.com and cure-us.com; copy is HEAL's own and
 * avoids prices, guarantees and certifications.
 */

export type ServiceSlug =
  "professional-services" | "biomedical-equipment-management" | "rural-healthcare";

/** A titled item; body optional (some "why" and "how" items are title only). */
export type ServiceItem = { title: string; body?: Lines; link?: Cta };

export type ServiceCard = {
  title: string;
  body: Lines;
  /** Mono spec line, `null` until confirmed. */
  spec: string | null;
  photo: PhotoId;
};

export type ProofItem = { title: string; body: Lines; photo: PhotoId };

type Block<T> = { eyebrow: string; h2: Lines; items: readonly T[] };

export type ServiceExtra =
  | {
      kind: "professional";
      staffing: Block<ServiceItem>;
      /** Chip list shown under "Work we do". */
      installs: { label: string; items: readonly string[] };
    }
  | {
      kind: "biomedical";
      /** Wrapped list under the three equipment cards. */
      moreEquipment: readonly string[];
      coverage: Block<ServiceItem>;
      compliance: { eyebrow: string; h2: Lines; body: Lines; list: readonly string[] };
    }
  | { kind: "rural"; audience: { eyebrow: string; items: readonly string[] } };

export type RelatedKey = ServiceSlug | "asset-disposition" | "equipment-planning";

export type ServicePage = {
  slug: ServiceSlug;
  /** Card title on the hub, and the option in the service request form. */
  title: string;
  summary: Lines;
  cardPhoto: PhotoId;
  hero: PageHeroContent;
  overview: { eyebrow: string; h2: Lines; body: Lines; glance: readonly string[] };
  included: Block<ServiceItem>;
  extra: ServiceExtra;
  steps: Block<ServiceItem>;
  why: { eyebrow: string; items: readonly ServiceItem[] };
  faq: Block<FaqItem>;
  related: readonly RelatedKey[];
};

const parent = { label: "Service", href: "/service" };
const faqEyebrow = "FAQ";
const whyEyebrow = "Why HEAL";
const glanceLabel = "At a glance";

const requestCtas = (secondary: string) => [
  { label: "Request service", href: "#request" },
  { label: secondary, href: "#included" },
];

const toDisposition: Cta = { label: "Asset Disposition", href: "/asset-disposition" };
const toPlanning: Cta = { label: "Equipment Planning", href: "/equipment-planning" };

const professional: ServicePage = {
  slug: "professional-services",
  title: "Professional services",
  summary: { desktop: ["Installation, de-installation and", "technicians on demand."] },
  cardPhoto: "03",
  hero: {
    breadcrumb: { parent, label: "Professional services" },
    h1: {
      desktop: ["Installation, moves and", "technicians on demand."],
      mobile: ["Installation,", "moves and", "technicians", "on demand."],
    },
    lead: {
      desktop: [
        "We install, de-install and relocate medical",
        "equipment, and supply biomedical",
        "technicians when you need extra hands,",
        "anywhere in the US.",
      ],
      mobile: [
        "We install, de-install and",
        "relocate medical equipment, and",
        "supply biomedical technicians",
        "when you need extra hands,",
        "anywhere in the US.",
      ],
    },
    ctas: requestCtas("What's included"),
    photo: "42",
  },
  overview: {
    eyebrow: "Professional services",
    h2: {
      desktop: ["Hands-on help for the work", "around your equipment."],
      mobile: ["Hands-on help for", "the work around", "your equipment."],
    },
    body: {
      desktop: [
        "New equipment needs installing and testing.",
        "Old equipment needs disconnecting, wiping",
        "and taking away. Rooms get renovated and",
        "departments move. And sometimes your team",
        "simply needs another technician for a week.",
        "HEAL plans and does this work with you, so",
        "equipment is safe, tested and documented",
        "when we hand it back.",
      ],
      mobile: [
        "New equipment needs installing",
        "and testing. Old equipment needs",
        "disconnecting, wiping and taking",
        "away. Rooms get renovated and",
        "departments move. And sometimes",
        "your team simply needs another",
        "technician for a week. HEAL plans",
        "and does this work with you, so",
        "equipment is safe, tested and",
        "documented when we hand it back.",
      ],
    },
    glance: [
      "Nationwide",
      "Planned around your downtime",
      "Tested before handover",
      "Old equipment bought back",
    ],
  },
  included: {
    eyebrow: "What's included",
    h2: { desktop: ["The work we take on."] },
    items: [
      {
        title: "Installation",
        body: {
          desktop: [
            "Delivery, set-up, connection and",
            "performance testing, so new or refurbished",
            "equipment is ready for clinical use.",
          ],
        },
      },
      {
        title: "De-installation",
        body: {
          desktop: [
            "Safe disconnection, data wiping for devices",
            "that store data, packing and removal when",
            "equipment is retired.",
          ],
        },
      },
      {
        title: "Relocation",
        body: {
          desktop: [
            "Moving equipment between rooms, floors or",
            "sites: de-install, move, re-install and",
            "test, in one job.",
          ],
        },
      },
      {
        title: "Technicians on demand",
        body: {
          desktop: [
            "Biomedical technicians for a day, a project",
            "or longer-term cover while your team is",
            "short.",
          ],
        },
      },
      {
        title: "Inspection teams",
        body: {
          desktop: [
            "A team that travels to you for annual",
            "inspections, PM backlogs or a new",
            "department opening.",
          ],
        },
      },
      {
        title: "Inventory and asset counts",
        body: {
          desktop: [
            "A walk-through of what you own and where",
            "it is, so your equipment list matches",
            "the floor.",
          ],
        },
      },
    ],
  },
  extra: {
    kind: "professional",
    staffing: {
      eyebrow: "Hiring on demand",
      h2: { desktop: ["Extra hands, sized", "to the job."] },
      items: [
        {
          title: "Short-term cover",
          body: {
            desktop: [
              "Leave, vacancies or a busy month. A",
              "technician who fits into your team's",
              "routine.",
            ],
          },
        },
        {
          title: "Project teams",
          body: {
            desktop: [
              "Go-lives, renovations and inspection",
              "backlogs, planned and delivered as one",
              "project.",
            ],
          },
        },
        {
          title: "Ongoing support",
          body: {
            desktop: [
              "Regular days on site each month for",
              "facilities without a full-time biomed team.",
            ],
          },
        },
      ],
    },
    installs: {
      label: "Equipment we install and move",
      items: [
        "Patient monitoring systems",
        "Ultrasound",
        "X-ray and imaging",
        "Surgical lights and booms",
        "Ventilators and anesthesia",
        "Beds and stretchers",
        "Lab and histology equipment",
      ],
    },
  },
  steps: {
    eyebrow: "How it works",
    h2: { desktop: ["From a call to", "a job done."] },
    items: [
      {
        title: "Tell us the job",
        body: {
          desktop: ["The equipment, the site and the timing.", "A list or photos is enough."],
        },
      },
      {
        title: "We plan it with you",
        body: {
          desktop: [
            "Scope, people and schedule agreed before",
            "anyone arrives, built around your",
            "downtime.",
          ],
        },
      },
      {
        title: "We do the work",
        body: { desktop: ["On site, by biomedical technicians."] },
      },
      {
        title: "Tested and documented",
        body: { desktop: ["Equipment tested before handover, with a", "record of what was done."] },
      },
    ],
  },
  why: {
    eyebrow: whyEyebrow,
    items: [
      {
        title: "Engineer-led",
        body: { desktop: ["Every job planned or checked by a", "biomedical engineer."] },
      },
      {
        title: "One partner",
        body: { desktop: ["Install, move, service and buy the old", "equipment in the same job."] },
      },
      { title: "Nationwide", body: { desktop: ["We travel to you."] } },
    ],
  },
  faq: {
    eyebrow: faqEyebrow,
    h2: { desktop: ["Questions about", "professional services."] },
    items: [
      {
        question: "Do you install equipment you didn't sell?",
        answer: {
          desktop: [
            "Yes, wherever it was bought. Send us the",
            "make and model and we'll confirm.",
          ],
        },
      },
      {
        question: "Can you work around our clinical schedule?",
        answer: {
          desktop: [
            "Yes. Tell us when the room or department",
            "can go down and we plan the work around",
            "it.",
          ],
        },
      },
      {
        question: "What happens to the equipment we're replacing?",
        answer: {
          desktop: ["We can de-install it, wipe any data and", "make you an offer for it."],
        },
        link: { label: "See Asset Disposition", href: "/asset-disposition" },
      },
      {
        question: "Can we hire a technician for a short period?",
        answer: {
          desktop: [
            "Yes, for a day, a project or longer-term",
            "cover. Tell us the dates and the work.",
          ],
        },
      },
      {
        question: "Where do you work?",
        answer: {
          desktop: [
            "Nationwide. We're based in Sacramento,",
            "California, and travel to facilities",
            "across the US.",
          ],
        },
      },
    ],
  },
  related: ["biomedical-equipment-management", "rural-healthcare", "asset-disposition"],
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
        "Repair, preventive maintenance and",
        "calibration for ventilators, monitors and",
        "the rest of your clinical equipment,",
        "nationwide.",
      ],
      mobile: [
        "Repair, preventive maintenance",
        "and calibration for ventilators,",
        "monitors and the rest of your",
        "clinical equipment, nationwide.",
      ],
    },
    ctas: requestCtas("What's included"),
    photo: "43",
  },
  overview: {
    eyebrow: "Equipment management",
    h2: {
      desktop: ["Keep every device safe,", "accurate and in use."],
      mobile: ["Keep every device", "safe, accurate", "and in use."],
    },
    body: {
      desktop: [
        "Biomedical equipment management is the",
        "work that keeps clinical devices ready for",
        "patients: fixing what breaks, servicing it",
        "on schedule, checking it reads true and",
        "keeping the records that prove it. HEAL",
        "does this for hospitals, clinics and labs",
        "that need an outside team or extra",
        "support for their own.",
      ],
      mobile: [
        "Biomedical equipment management",
        "is the work that keeps clinical",
        "devices ready for patients: fixing",
        "what breaks, servicing it on",
        "schedule, checking it reads true",
        "and keeping the records that prove",
        "it. HEAL does this for hospitals,",
        "clinics and labs that need an",
        "outside team or extra support for",
        "their own.",
      ],
    },
    glance: [
      "Repair and preventive maintenance",
      "Calibration and safety testing",
      "Service records for every job",
      "Nationwide",
    ],
  },
  included: {
    eyebrow: "What's included",
    h2: {
      desktop: ["Everything it takes to keep", "equipment safe and in use."],
      mobile: ["Everything it takes", "to keep equipment", "safe and in use."],
    },
    items: [
      {
        title: "Corrective repair",
        body: {
          desktop: [
            "Fault finding and repair to get devices back",
            "on the floor, with parts from our own",
            "inventory where it helps.",
          ],
        },
      },
      {
        title: "Preventive maintenance",
        body: {
          desktop: [
            "Scheduled servicing to manufacturer",
            "recommendations, catching wear and drift",
            "before they become downtime.",
          ],
        },
      },
      {
        title: "Calibration",
        body: {
          desktop: ["Checking and correcting readings and", "outputs so devices stay accurate."],
        },
      },
      {
        title: "Electrical safety testing",
        body: {
          desktop: [
            "Safety checks on clinical devices at",
            "inspection, after repair and before reuse.",
          ],
        },
      },
      {
        title: "Performance verification",
        body: {
          desktop: [
            "Testing against manufacturer specifications",
            "before equipment goes back into use.",
          ],
        },
      },
      {
        title: "Incoming inspection",
        body: {
          desktop: ["Checking new and refurbished equipment", "before it reaches patients."],
        },
      },
      {
        title: "Records you can show a surveyor",
        body: {
          desktop: [
            "Every job documented, so your maintenance",
            "history is ready when it's asked for.",
          ],
        },
      },
      {
        title: "End-of-life planning",
        body: { desktop: ["Advice on repair versus replace, and a", "buyer for what you retire."] },
        link: toPlanning,
      },
    ],
  },
  extra: {
    kind: "biomedical",
    moreEquipment: [
      "Anesthesia machines",
      "Patient monitors",
      "Infusion pumps",
      "Defibrillators",
      "Sterilizers and autoclaves",
      "Surgical tables and lights",
      "Endoscopy",
      "Lab analyzers",
    ],
    coverage: {
      eyebrow: "Ways to work with us",
      h2: {
        desktop: ["As needed, on a schedule, or", "alongside your team."],
        mobile: ["As needed, on a", "schedule, or alongside", "your team."],
      },
      items: [
        {
          title: "As needed",
          body: { desktop: ["Call us when something breaks. You pay", "for the work done."] },
        },
        {
          title: "Scheduled program",
          body: {
            desktop: [
              "A planned maintenance schedule for your",
              "inventory, with visits and records",
              "handled by us.",
            ],
          },
        },
        {
          title: "Support for your team",
          body: {
            desktop: ["Extra hands and engineering backup for", "an in-house biomed department."],
          },
        },
      ],
    },
    compliance: {
      eyebrow: "Compliance",
      h2: { desktop: ["Records ready when", "the surveyor asks."] },
      body: {
        desktop: [
          "Our work and records follow manufacturer",
          "recommendations and support what The Joint",
          "Commission, CMS and NFPA 99 expect from",
          "your equipment program. Every repair,",
          "inspection and calibration is documented",
          "against the device it covers.",
        ],
        mobile: [
          "Our work and records follow",
          "manufacturer recommendations and",
          "support what The Joint Commission,",
          "CMS and NFPA 99 expect from your",
          "equipment program. Every repair,",
          "inspection and calibration is",
          "documented against the device",
          "it covers.",
        ],
      },
      list: ["The Joint Commission", "CMS Conditions of Participation", "NFPA 99"],
    },
  },
  steps: {
    eyebrow: "How it works",
    h2: { desktop: ["From the fault", "to the record."] },
    items: [
      { title: "Send us your list or the fault" },
      { title: "We assess and quote" },
      { title: "We service and test" },
      { title: "You get the record" },
    ],
  },
  why: {
    eyebrow: whyEyebrow,
    items: [
      { title: "A direct line to the engineer", body: { desktop: ["Not a call center."] } },
      {
        title: "Straight answers",
        body: { desktop: ["Repair or replace, we tell you plainly."] },
      },
      {
        title: "Parts and equipment in-house",
        body: {
          desktop: [
            "We buy and refurbish equipment, so parts",
            "and replacements are closer to hand.",
          ],
        },
      },
    ],
  },
  faq: {
    eyebrow: faqEyebrow,
    h2: { desktop: ["Questions about", "equipment management."] },
    items: [
      {
        question: "What is the difference between preventive maintenance and repair?",
        answer: {
          desktop: [
            "Repair fixes a device after it fails.",
            "Preventive maintenance services it on a",
            "schedule so it fails less often and stays",
            "accurate.",
          ],
        },
      },
      {
        question: "How often should equipment get preventive maintenance?",
        answer: {
          desktop: [
            "It depends on the device and its",
            "manufacturer's recommendations. We help",
            "you set a schedule for your inventory.",
          ],
        },
      },
      {
        question: "Do you service equipment from any manufacturer?",
        answer: {
          desktop: ["Send us the make and model and we'll", "confirm whether we can service it."],
        },
      },
      {
        question: "Which standards does your work support?",
        answer: {
          desktop: [
            "Our work and records support what The",
            "Joint Commission, CMS and NFPA 99 expect",
            "from a hospital's equipment program.",
          ],
        },
      },
      {
        question: "Can you work alongside our in-house biomed team?",
        answer: {
          desktop: [
            "Yes. We can take on overflow, specialty",
            "equipment or PM backlogs while your team",
            "handles the rest.",
          ],
        },
      },
      {
        question: "Do we get service records?",
        answer: { desktop: ["Yes. Every job is documented for your", "maintenance history."] },
      },
    ],
  },
  related: ["professional-services", "rural-healthcare", "equipment-planning"],
};

const rural: ServicePage = {
  slug: "rural-healthcare",
  title: "Rural healthcare",
  summary: { desktop: ["Budget-friendly service for", "facilities on a tight budget."] },
  cardPhoto: "45",
  hero: {
    breadcrumb: { parent, label: "Rural healthcare" },
    h1: {
      desktop: ["Equipment service for", "rural healthcare."],
      mobile: ["Equipment", "service for rural", "healthcare."],
    },
    lead: {
      desktop: [
        "Budget-friendly repair, maintenance and",
        "refurbished equipment for rural hospitals",
        "and clinics working on a tight budget.",
      ],
      mobile: [
        "Budget-friendly repair, maintenance",
        "and refurbished equipment for rural",
        "hospitals and clinics working on",
        "a tight budget.",
      ],
    },
    ctas: requestCtas("What we offer"),
    photo: "44",
  },
  overview: {
    eyebrow: "Rural healthcare",
    h2: {
      desktop: ["Big-system service, sized", "for a small budget."],
      mobile: ["Big-system service,", "sized for a", "small budget."],
    },
    body: {
      desktop: [
        "Rural hospitals and clinics need the same",
        "safe, working equipment as a large health",
        "system, often without an in-house biomed",
        "team and with service contracts priced for",
        "someone much bigger. HEAL gives rural",
        "facilities engineer-led service they can",
        "afford: pay for what you need, plan visits",
        "to keep travel costs down, and turn",
        "equipment you no longer use into budget",
        "for what you do.",
      ],
      mobile: [
        "Rural hospitals and clinics need",
        "the same safe, working equipment",
        "as a large health system, often",
        "without an in-house biomed team",
        "and with service contracts priced",
        "for someone much bigger. HEAL",
        "gives rural facilities engineer-led",
        "service they can afford: pay for",
        "what you need, plan visits to keep",
        "travel costs down, and turn",
        "equipment you no longer use into",
        "budget for what you do.",
      ],
    },
    glance: [
      "Free first conversation",
      "Service sized to your budget",
      "Refurbished equipment when new is out of reach",
      "Nationwide",
    ],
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
          desktop: [
            "Service scoped to your equipment and your",
            "budget, not to a large health system.",
          ],
        },
      },
      {
        title: "Planned visits",
        body: {
          desktop: [
            "We group maintenance into planned visits",
            "where we can, to keep travel costs down.",
          ],
        },
      },
      {
        title: "Preventive maintenance",
        body: {
          desktop: ["A schedule that keeps equipment running", "and avoids costly breakdowns."],
        },
      },
      {
        title: "Refurbished equipment",
        body: {
          desktop: [
            "Tested, refurbished equipment from our",
            "inventory when new is out of reach.",
          ],
        },
      },
      {
        title: "Value from idle equipment",
        body: {
          desktop: ["We buy equipment you no longer use, so", "it helps fund what you need."],
        },
        link: toDisposition,
      },
      {
        title: "Help planning replacements",
        body: {
          desktop: [
            "A clear view of what to repair, what to",
            "replace and when, so capital goes further.",
          ],
        },
        link: toPlanning,
      },
    ],
  },
  extra: {
    kind: "rural",
    audience: {
      eyebrow: "Who it's for",
      items: [
        "Critical access hospitals",
        "Rural health clinics",
        "Community hospitals",
        "Federally qualified health centers",
        "Tribal health facilities",
        "Small surgery and imaging centers",
      ],
    },
  },
  steps: {
    eyebrow: "How it works",
    h2: { desktop: ["Start with a", "conversation."] },
    items: [
      {
        title: "Talk to us",
        body: {
          desktop: ["A free first conversation: what you have,", "what's failing and your budget."],
        },
      },
      {
        title: "Get a plan",
        body: { desktop: ["What to do now, what can wait and", "what it costs."] },
      },
      {
        title: "Keep running",
        body: { desktop: ["Service on a schedule that works", "for you."] },
      },
    ],
  },
  why: {
    eyebrow: whyEyebrow,
    items: [
      { title: "Engineer-led" },
      { title: "Straight answers on cost" },
      { title: "One partner for service, parts and buy-back" },
    ],
  },
  faq: {
    eyebrow: faqEyebrow,
    h2: { desktop: ["Questions about", "rural service."] },
    items: [
      {
        question: "Do you work with critical access hospitals?",
        answer: {
          desktop: [
            "Yes. Rural and critical access hospitals",
            "are who this service is built for.",
          ],
        },
      },
      {
        question: "Can you reach remote facilities?",
        answer: {
          desktop: ["Yes. We work nationwide and plan visits", "to keep travel costs down."],
        },
      },
      {
        question: "Can selling equipment help pay for service?",
        answer: {
          desktop: [
            "Often, yes. Equipment you no longer use",
            "can be sold to HEAL and put toward what",
            "you need.",
          ],
        },
        link: toDisposition,
      },
      {
        question: "What does the first conversation cost?",
        answer: {
          desktop: ["Nothing. Tell us what you have and what", "your budget looks like."],
        },
      },
    ],
  },
  related: ["biomedical-equipment-management", "professional-services", "asset-disposition"],
};

export const service = {
  hero: {
    breadcrumb: { label: "Service" },
    h1: {
      desktop: ["Biomedical service, wherever", "your equipment is."],
      mobile: ["Biomedical", "service, wherever", "your equipment is."],
    },
    lead: {
      desktop: [
        "Installation, repair, maintenance and",
        "calibration for hospitals, clinics and labs",
        "across the US, plus budget-friendly service",
        "for rural facilities.",
      ],
      mobile: [
        "Installation, repair, maintenance",
        "and calibration for hospitals,",
        "clinics and labs across the US,",
        "plus budget-friendly service for",
        "rural facilities.",
      ],
    },
    ctas: [
      { label: "Request service", href: "#request" },
      { label: "Our services", href: "#services" },
    ],
    photo: "28",
  } satisfies PageHeroContent,

  /** Hub overview paragraph under the hero (batch 3). */
  overview: {
    eyebrow: "Nationwide",
    body: {
      desktop: [
        "HEAL is run by a biomedical engineer. We",
        "install, move, repair, maintain and",
        "calibrate clinical equipment, supply",
        "technicians when your team is short, and",
        "help rural facilities keep equipment",
        "working on a tight budget. We work",
        "nationwide from Sacramento, California.",
      ],
      mobile: [
        "HEAL is run by a biomedical",
        "engineer. We install, move,",
        "repair, maintain and calibrate",
        "clinical equipment, supply",
        "technicians when your team is",
        "short, and help rural",
        "facilities keep equipment",
        "working on a tight budget. We",
        "work nationwide from",
        "Sacramento, California.",
      ],
    } satisfies Lines,
  },

  categories: {
    id: "services",
    eyebrow: "Our services",
    h2: {
      desktop: ["Three ways we keep", "equipment working."],
      mobile: ["Three ways we", "keep equipment", "working."],
    } satisfies Lines,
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
        spec: "Critical care · Transport · Home",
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
        spec: "Cart-based · Portable · Probes",
        photo: "30",
      },
      {
        title: "Histology",
        body: { desktop: ["Service for the instruments behind", "the lab's daily work."] },
        spec: "Microtomes · Processors · Embedding",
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
   * Professional services "Work we do" (batch 3). Stock photos, so the copy
   * describes the kinds of jobs HEAL does, not specific past projects: no
   * facility names, dates or "case study" wording. Swap in real job photos
   * later without changing the copy. The first item is the 21:9 lead.
   */
  proofOfWork: {
    eyebrow: "Work we do",
    h2: { desktop: ["The jobs we're", "called in for."] } satisfies Lines,
    items: [
      {
        title: "Imaging installs",
        body: { desktop: ["Delivery, set-up and testing of imaging", "equipment."] },
        photo: "46",
      },
      {
        title: "Monitoring system set-up",
        body: { desktop: ["Patient monitors mounted, connected", "and checked."] },
        photo: "47",
      },
      {
        title: "Department moves",
        body: { desktop: ["Equipment de-installed, moved and", "re-installed in one job."] },
        photo: "48",
      },
      {
        title: "Bench testing",
        body: { desktop: ["Devices tested before they go back", "into service."] },
        photo: "49",
      },
      {
        title: "Retired equipment removal",
        body: { desktop: ["Disconnected, wiped, packed and", "taken away."] },
        photo: "50",
      },
      {
        title: "Technicians on site",
        body: { desktop: ["Extra hands when your team is short."] },
        photo: "51",
      },
    ] satisfies readonly ProofItem[],
  },

  /** Related services cards: targets outside the three service pages. */
  relatedLabel: "Related services",
  relatedTargets: {
    "asset-disposition": {
      title: "Asset Disposition",
      line: "We buy equipment and in-date supplies.",
      href: "/asset-disposition",
    },
    "equipment-planning": {
      title: "Equipment Planning",
      line: "Capital planning and asset management.",
      href: "/equipment-planning",
    },
  },

  glanceLabel,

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

  faq: {
    id: "service-faq",
    eyebrow: faqEyebrow,
    h2: { desktop: ["Questions about service."] } satisfies Lines,
    items: [
      {
        question: "Where do you work?",
        answer: {
          desktop: [
            "Nationwide. We're based in Sacramento,",
            "California, and work with facilities",
            "across the US.",
          ],
        },
      },
      {
        question: "Do you service equipment you didn't sell?",
        answer: {
          desktop: [
            "Yes, wherever it was bought. Send us the",
            "make and model and we'll confirm.",
          ],
        },
      },
      {
        question: "How do I request service?",
        answer: {
          desktop: [
            "Use the form below or call (347) 837-9746.",
            "The make, model and what's happening is",
            "enough to start.",
          ],
        },
      },
    ] satisfies readonly FaqItem[],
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
