"use client";

import type { Lines } from "@/content/types";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Marquee from "@/components/ui/Marquee";
import { MaskText } from "@/components/ui/MaskText";
import { cn } from "@/lib/utils";

export type BrandLogo = { name: string; logo: string | null; aspect: number | null };

const height = "h-[max(28px,calc(36*var(--multiplier)))]";
const gap = "gap-[calc(72*var(--multiplier))]";
const fade = "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]";

/**
 * One brand: the supplied file (SVG or PNG) as a plain <img>, greyed with
 * `grayscale(1)` at 0.55 opacity so every logo reads as one muted tone. A
 * CSS mask would erase white details (Masimo, Olympus), so the artwork is
 * shown as drawn. Decorative here: the sr-only list names each brand. No
 * file: the brand name as text at the same height.
 */
function Mark({ brand, inGrid = false }: { brand: BrandLogo; inGrid?: boolean }) {
  if (!brand.logo || !brand.aspect) {
    return (
      <span className={cn("flex shrink-0 items-center type-h3 text-muted", height)}>
        {brand.name}
      </span>
    );
  }
  return (
    // Plain <img>: small static logos, sized from their own aspect; next/image adds nothing here.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={brand.logo}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cn(
        "block w-auto shrink-0 opacity-55 grayscale",
        // In the still grid a wide logo may shrink to its cell; contain keeps its shape.
        inGrid ? "max-w-full object-contain object-left" : "max-w-none",
        height,
      )}
      style={{ aspectRatio: brand.aspect }}
    />
  );
}

/** One run of logos; trailing padding equals the gap so the -50% loop is seamless. */
function Run({ brands }: { brands: readonly BrandLogo[] }) {
  return (
    <span className={cn("flex items-center pr-[calc(72*var(--multiplier))]", gap)}>
      {brands.map((brand) => (
        <Mark key={brand.name} brand={brand} />
      ))}
    </span>
  );
}

/**
 * "Brands we buy" strip (client). Screen readers get the sr-only list; the
 * moving track is aria-hidden. Hovering with a mouse slows it to 0.4. Edge
 * fade 8% each side. Reduced motion: a still grid, 5 per row (3 on phones).
 */
export function BrandStrip({
  label,
  brands,
  surface,
  disclaimer,
}: {
  label: string;
  brands: readonly BrandLogo[];
  surface: boolean;
  disclaimer: Lines | null;
}) {
  const reduced = useReducedMotion();
  return (
    <Section
      theme="light"
      surface={surface}
      flush
      labelledBy="brands-title"
      className="overflow-hidden py-[calc(var(--s-section-gap)*0.5)]"
    >
      <div className="px-margin-edge">
        <Eyebrow>
          <span id="brands-title">{label}</span>
        </Eyebrow>
      </div>
      <ul className="sr-only">
        {brands.map((brand) => (
          <li key={brand.name}>{brand.name}</li>
        ))}
      </ul>
      {reduced ? (
        <div
          aria-hidden="true"
          className="mt-[calc(var(--s-section-gap)*0.3)] grid grid-cols-3 items-center justify-items-start gap-x-gutter gap-y-8 px-margin-edge md:grid-cols-5"
        >
          {brands.map((brand) => (
            <Mark key={brand.name} brand={brand} inGrid />
          ))}
        </div>
      ) : (
        <div aria-hidden="true" className={cn("mt-[calc(var(--s-section-gap)*0.3)]", fade)}>
          <Marquee max="-50%" speed={-3} hoverRate={0.4}>
            {/* Two identical halves so the -50% wrap is seamless. */}
            <Run brands={brands} />
            <Run brands={brands} />
          </Marquee>
        </div>
      )}
      {disclaimer && (
        <div className="mt-[calc(var(--s-section-gap)*0.3)] px-margin-edge">
          <MaskText as="p" className="type-small text-muted" lines={disclaimer} />
        </div>
      )}
    </Section>
  );
}
