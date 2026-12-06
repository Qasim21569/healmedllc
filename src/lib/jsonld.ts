import { site } from "@/content/site";
import type { Lines } from "@/content/types";
import { SITE_URL } from "./seo";

const businessRef = { "@id": `${SITE_URL}/#business` };
const unitedStates = { "@type": "Country", name: "United States" } as const;
const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/** Serialises JSON-LD safely for a <script> tag. */
export function jsonLdScript(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * LocalBusiness for the root layout. `sameAs` lists only public profile URLs
 * (socials once set). The store links are seller dashboards, so they stay out.
 */
export function localBusiness() {
  const sameAs = [site.social.linkedin, site.social.instagram].filter((u): u is string =>
    Boolean(u),
  );
  const { address } = site.contact;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: site.brand,
    legalName: site.legalName,
    slogan: site.brandLine,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}/opengraph-image`,
    telephone: "+1-347-837-9746",
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    areaServed: unitedStates,
    knowsAbout: [
      "medical equipment disposition",
      "biomedical equipment maintenance",
      "medical equipment installation",
      "in-date medical supplies",
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/** FAQPage from the questions that have an answer on the page. */
export function faqPage(
  items: readonly { question: string; answer: { desktop: readonly string[] } | null }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .filter((i) => i.answer)
      .map((i) => ({
        "@type": "Question",
        name: i.question,
        acceptedAnswer: { "@type": "Answer", text: i.answer!.desktop.join(" ") },
      })),
  };
}

/** Service on /service, the three service pages and Asset Disposition. */
export function service({
  name,
  serviceType,
  description,
  path,
}: {
  name: string;
  serviceType: string;
  description: Lines;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description: description.desktop.join(" "),
    provider: businessRef,
    areaServed: unitedStates,
    url: abs(path),
  };
}

/**
 * BreadcrumbList matching the visible breadcrumb: Home, an optional parent,
 * then the current page (last item without `item`, as schema.org allows).
 */
export function breadcrumbs(items: readonly { name: string; path?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.path ? { item: abs(item.path) } : {}),
    })),
  };
}

/** Heal365, HEAL's client portal. No `offers`: it is included, not sold. */
export function webApplication() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: site.heal365.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: site.heal365.url,
    provider: businessRef,
  };
}
