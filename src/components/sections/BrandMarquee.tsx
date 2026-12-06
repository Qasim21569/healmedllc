import { site } from "@/content/site";
import { imageAspect } from "@/lib/public-files";
import { BrandStrip, type BrandLogo } from "./BrandStrip";

/**
 * "Brands we buy" (light, T5 marquee), server side. Reads each logo file in
 * /public/brand/ at build time for its aspect (SVG viewBox or PNG header),
 * so the strip has no layout shift. A missing or unreadable file falls back to the brand name.
 * `disclaimer` adds the ownership line (Asset Disposition only).
 */
export function BrandMarquee({
  surface = false,
  disclaimer = false,
}: {
  surface?: boolean;
  disclaimer?: boolean;
}) {
  const brands: BrandLogo[] = site.brands.items.map(({ name, logo }) => {
    const aspect = imageAspect(logo);
    return { name, logo: aspect ? logo : null, aspect };
  });
  return (
    <BrandStrip
      label={site.brands.label}
      brands={brands}
      surface={surface}
      disclaimer={disclaimer ? site.brandsDisclaimer : null}
    />
  );
}
