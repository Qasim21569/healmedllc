/**
 * Per-route title and description (CONTENT.md, SEO). Title template is
 * "%s | Heal Med LLC"; Home uses an absolute title.
 */

export type RouteKey =
  | "/"
  | "/equipment-planning"
  | "/asset-disposition"
  | "/service"
  | "/service/professional-services"
  | "/service/biomedical-equipment-management"
  | "/service/rural-healthcare"
  | "/heal365"
  | "/about"
  | "/shop"
  | "/contact"
  | "/privacy"
  | "/terms";

export type RouteSeo = {
  title: string;
  /** Home only: skip the "%s | Heal Med LLC" template. */
  absolute?: boolean;
  description: string;
};

export const seoTemplate = "%s | Heal Med LLC";

export const seo: Record<RouteKey, RouteSeo> = {
  "/": {
    title: "HEAL · Medical Equipment Disposition, Service and Planning",
    absolute: true,
    description:
      "We buy, service and responsibly retire hospital equipment and in-date supplies nationwide, from Sacramento. Engineer-led, fair value, every device on record.",
  },
  "/equipment-planning": {
    title: "Medical Equipment Planning and Capital Planning",
    description:
      "Consultation, capital planning and asset management for hospitals and clinics, led by a biomedical engineer.",
  },
  "/asset-disposition": {
    title: "Sell Used Medical Equipment and In-Date Supplies",
    description:
      "We recover the value of hospital assets. Fair offers for medical and imaging equipment and in-date supplies, with removal, data wiping and paperwork handled.",
  },
  "/service": {
    title: "Biomedical Equipment Service, Nationwide",
    description:
      "Installation, repair, preventive maintenance, calibration and technicians on demand for hospitals and clinics nationwide, plus budget-friendly rural service.",
  },
  "/service/professional-services": {
    title: "Medical Equipment Installation, Relocation and Technicians on Demand",
    description:
      "Installation, de-installation and relocation of medical equipment, plus biomedical technicians for short-term cover and projects, nationwide.",
  },
  "/service/biomedical-equipment-management": {
    title: "Biomedical Equipment Repair, Preventive Maintenance and Calibration",
    description:
      "Repair, preventive maintenance, calibration and safety testing for ventilators, monitors and clinical equipment, with records for every job. Nationwide.",
  },
  "/service/rural-healthcare": {
    title: "Affordable Biomedical Service for Rural Hospitals and Clinics",
    description:
      "Budget-friendly equipment repair, maintenance and refurbished equipment for critical access hospitals and rural clinics. Free first conversation.",
  },
  "/heal365": {
    title: "Heal365 · Hospital Equipment Disposition Portal",
    description:
      "Heal365 is HEAL's client portal: track every device from pickup to its next home, with custody records, certificates of data sanitization and pickup manifests.",
  },
  "/about": {
    title: "About HEAL",
    description:
      "We help hospitals and clinics retire surplus and in-date equipment, making sure it is reused, resold or recycled responsibly. Run by a biomedical engineer.",
  },
  "/shop": {
    title: "Used Medical Equipment Parts, Cables and Batteries",
    description:
      "Tested medical equipment parts, cables and batteries from HEAL. Browse our eBay and DOTmed listings or ask us to check stock.",
  },
  "/contact": {
    title: "Contact",
    description:
      "Call (347) 837-9746, email info@healmedllc.com or send us a message. Sacramento, California.",
  },
  "/privacy": {
    title: "Privacy policy",
    description: "How Heal Med LLC handles the information you share through this website.",
  },
  "/terms": {
    title: "Terms of use",
    description:
      "The terms that cover this website and the used medical equipment, supplies and services Heal Med LLC sells or provides.",
  },
};
