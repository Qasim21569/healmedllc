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
    title: "HEAL · Providing a second life to your asset",
    absolute: true,
    description:
      "We plan, buy, service and responsibly retire hospital equipment, from Sacramento, California, for facilities nationwide. Engineer-led, fair value, data protected.",
  },
  "/equipment-planning": {
    title: "Medical Equipment Planning & Capital Planning",
    description:
      "Consultation, capital planning and asset management for hospitals and clinics, led by a biomedical engineer.",
  },
  "/asset-disposition": {
    title: "Sell Used Medical Equipment · Hospital Asset Disposition",
    description:
      "Get a fair offer for surplus and retired medical equipment. Engineer-assessed value, decommissioning and responsible resale.",
  },
  "/service": {
    title: "Biomedical Equipment Service, Nationwide",
    description:
      "Professional services, biomedical equipment management and budget-friendly rural healthcare service for facilities across the US.",
  },
  "/service/professional-services": {
    title: "Medical Equipment Installation & Technicians on Demand",
    description:
      "Installation, de-installation and biomedical technicians on demand for hospitals and clinics nationwide.",
  },
  "/service/biomedical-equipment-management": {
    title: "Biomedical Equipment Management, Repair & Calibration",
    description:
      "Service, repair, preventive maintenance and calibration for ventilators and other clinical equipment, nationwide.",
  },
  "/service/rural-healthcare": {
    title: "Budget-Friendly Equipment Service for Rural Healthcare",
    description:
      "Affordable biomedical service, maintenance and refurbished equipment for rural hospitals and clinics on a tight budget.",
  },
  "/about": {
    title: "About HEAL",
    description:
      "HEAL plans, buys, services and responsibly retires medical equipment for hospitals, clinics and labs.",
  },
  "/shop": {
    title: "Medical Equipment Parts, Cables & Batteries",
    description:
      "Tested equipment, cables, parts and batteries. Full inventory on our eBay and DOTmed stores.",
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
