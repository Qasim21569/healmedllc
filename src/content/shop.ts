import type { Cta, Lines, PageHeroContent, Pending, PhotoId } from "./types";
import { site, storeCtas } from "./site";

export type ShopCategory = {
  id: "cables" | "parts" | "batteries";
  title: string;
  body: Lines;
  photo: PhotoId;
  /** Category-specific store pages; `null` falls back to the store URL. */
  ebayUrl: Pending<string>;
  dotmedUrl: Pending<string>;
};

export type StoreCard = {
  name: string;
  title: string;
  body: Lines;
  cta: string;
  /** From site.stores. `null` = [need], the card renders nothing. */
  url: string | null;
  tone: "brand" | "ink";
};

const storeLabels = { ebay: "Shop on eBay", dotmed: "Shop on DOTmed" };

export const shop = {
  hero: {
    breadcrumb: { label: "Shop" },
    h1: {
      desktop: ["Tested equipment,", "parts and accessories."],
      mobile: ["Tested", "equipment,", "parts and", "accessories."],
    },
    lead: {
      desktop: [
        "Browse what's in stock. Our full inventory",
        "is listed on our eBay and DOTmed stores.",
      ],
      mobile: [
        "Browse what's in stock. Our full",
        "inventory is listed on our eBay",
        "and DOTmed stores.",
      ],
    },
    ctas: storeCtas(storeLabels),
    photo: "35",
  } satisfies PageHeroContent,

  categories: {
    eyebrow: "Categories",
    items: [
      {
        id: "cables",
        title: "Cables",
        body: { desktop: ["Patient cables, leads and power", "cables for common systems."] },
        photo: "36",
        ebayUrl: null,
        dotmedUrl: null,
      },
      {
        id: "parts",
        title: "Parts",
        body: { desktop: ["Tested replacement parts pulled", "from retired equipment."] },
        photo: "37",
        ebayUrl: null,
        dotmedUrl: null,
      },
      {
        id: "batteries",
        title: "Batteries",
        body: { desktop: ["Replacement batteries for monitors,", "ventilators and carts."] },
        photo: "38",
        ebayUrl: null,
        dotmedUrl: null,
      },
    ] satisfies readonly ShopCategory[],
    /** Where a category tile itself leads (the store buttons sit under it). */
    fallbackHref: "#stock-check",
    /** Per-category store buttons (client call, 2026-11-28). */
    storeLabels: { ebay: "View on eBay", dotmed: "View on DOTmed" },
  },

  stores: {
    eyebrow: "Stores",
    cards: [
      {
        name: "eBay",
        title: "Shop on eBay",
        body: {
          desktop: ["Refurbished equipment, parts and", "accessories, shipped across the US."],
        },
        cta: "Open store",
        url: site.stores.ebay,
        tone: "brand",
      },
      {
        name: "DOTmed",
        title: "Shop on DOTmed",
        body: { desktop: ["Equipment listings for hospitals", "and biomed teams."] },
        cta: "Open listings",
        url: site.stores.dotmed,
        tone: "ink",
      },
    ] satisfies readonly StoreCard[],
  },

  stockCheck: {
    id: "stock-check",
    eyebrow: "Can't find it?",
    h2: {
      desktop: ["Tell us the make and model", "and we'll check."],
      mobile: ["Tell us the make", "and model and", "we'll check."],
    } satisfies Lines,
  },
} as const;

/** Store buttons for one category: its own page if set, else the store. */
export function categoryStoreCtas(item: ShopCategory): Cta[] {
  const labels = shop.categories.storeLabels;
  const ebay = item.ebayUrl ?? site.stores.ebay;
  const dotmed = item.dotmedUrl ?? site.stores.dotmed;
  const out: Cta[] = [];
  if (ebay) out.push({ label: labels.ebay, href: ebay, external: true });
  if (dotmed) out.push({ label: labels.dotmed, href: dotmed, external: true });
  return out;
}
