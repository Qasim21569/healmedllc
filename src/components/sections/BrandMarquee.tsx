"use client";

import { site } from "@/content/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Marquee from "@/components/ui/Marquee";

const { brands } = site;

function Run({ copy }: { copy: number }) {
  return (
    <span className="flex items-center" aria-hidden="true">
      {brands.items.map((brand) => (
        <span key={`${copy}-${brand}`} className="flex items-center">
          <span>{brand}</span>
          <span className="mx-[0.6em] size-[0.14em] shrink-0 rounded-full bg-brand" />
        </span>
      ))}
    </span>
  );
}

/**
 * "Brands we buy" (light, T5 marquee). Brand names set in the site typeface,
 * muted, no logo artwork (client call, 2026-11-28). Screen readers get a real
 * list; the moving track is decorative. Reduced motion: the names wrap as a
 * still list so every brand stays visible.
 */
export function BrandMarquee({ surface = false }: { surface?: boolean }) {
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
          <span id="brands-title">{brands.label}</span>
        </Eyebrow>
      </div>
      <ul className="sr-only">
        {brands.items.map((brand) => (
          <li key={brand}>{brand}</li>
        ))}
      </ul>
      {reduced ? (
        <p
          aria-hidden="true"
          className="mt-[calc(var(--s-section-gap)*0.3)] flex flex-wrap gap-x-[0.8em] gap-y-2 px-margin-edge type-statement text-muted"
        >
          {brands.items.map((brand) => (
            <span key={brand}>{brand}</span>
          ))}
        </p>
      ) : (
        <div className="mt-[calc(var(--s-section-gap)*0.3)]">
          <Marquee max="-50%" speed={-3} className="type-statement text-muted">
            {/* Two identical halves so the -50% wrap is seamless. */}
            <Run copy={0} />
            <Run copy={1} />
          </Marquee>
        </div>
      )}
    </Section>
  );
}
