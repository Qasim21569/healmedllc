import { heal365 } from "@/content/heal365";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import {
  Heal365Access,
  Heal365Features,
  Heal365HeroVisual,
  Heal365Security,
  Heal365Steps,
} from "@/components/sections/heal365/Heal365Sections";
import { JsonLd } from "@/components/ui/JsonLd";
import { webApplication } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/heal365");

/**
 * Heal365, HEAL's client portal (batch 3). No signature.
 * Rhythm: brand → light → dark → surface → tint → light (FAQ) → (brand footer).
 */
export default function Page() {
  return (
    <>
      <JsonLd data={webApplication()} />
      <PageHero content={heal365.hero} visual={<Heal365HeroVisual />} />
      <Heal365Features />
      <Heal365Steps />
      <Heal365Security />
      <Heal365Access />
      <FaqSection
        id={heal365.faq.id}
        eyebrow={heal365.faq.eyebrow}
        h2={heal365.faq.h2}
        items={heal365.faq.items}
      />
    </>
  );
}
