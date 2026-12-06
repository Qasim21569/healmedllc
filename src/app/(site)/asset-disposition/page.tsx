import { disposition } from "@/content/disposition";
import { Section } from "@/components/layout/Section";
import { BrandMarquee } from "@/components/sections/BrandMarquee";
import { Supplies } from "@/components/sections/disposition/Supplies";
import { FaqSection } from "@/components/sections/FaqSection";
import { FormSection } from "@/components/sections/FormSection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { StepCards } from "@/components/sections/StepCards";
import { BreakoutTile } from "@/components/ui/BreakoutTile";
import { Button } from "@/components/ui/Button";
import { MaskText } from "@/components/ui/MaskText";
import { PulseSteps } from "@/components/ui/PulseSteps";
import { JsonLd } from "@/components/ui/JsonLd";
import { service as serviceLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { present } from "@/lib/utils";

export const metadata = pageMetadata("/asset-disposition");

/**
 * Asset Disposition. No signature.
 * Rhythm: brand → light → surface (brands) → brand (supplies) → tint → dark
 * → surface → light (FAQ) → (brand footer).
 */
export default function Page() {
  const { whatWeBuy, howItWorks, whySell, offer, faq } = disposition;
  const cards = whySell.cards.filter(present);

  return (
    <>
      <JsonLd
        data={serviceLd({
          name: "Asset Disposition",
          serviceType: "Medical equipment buyback",
          description: disposition.hero.lead,
          path: "/asset-disposition",
        })}
      />
      <PageHero content={disposition.hero} />

      <Section theme="light" id={whatWeBuy.id} labelledBy="buy-title">
        <SectionHead eyebrow={whatWeBuy.eyebrow} title={whatWeBuy.h2} id="buy-title" />
        <div className="mt-6 flex flex-col gap-4 md:ml-[calc((100%-var(--s-gutter))/2.9+var(--s-gutter))] md:flex-row md:items-center md:justify-between">
          <MaskText as="p" className="type-body text-body" lines={whatWeBuy.note} />
          <Button href={whatWeBuy.noteCta.href} variant="ghost" icon="arrow-down">
            {whatWeBuy.noteCta.label}
          </Button>
        </div>
        <ul className="mt-[calc(var(--s-section-gap)*0.4)] grid grid-cols-2 gap-x-gutter gap-y-12 lg:grid-cols-4">
          {whatWeBuy.tiles.map((tile, i) => (
            <li key={tile.id} id={tile.id}>
              <BreakoutTile
                title={tile.title}
                photo={tile.photo}
                href={tile.href}
                sizes="(min-width: 1024px) 23vw, 45vw"
                delay={(i % 4) * 0.08}
              >
                <MaskText
                  as="p"
                  className="type-small text-body"
                  lines={tile.caption}
                  delay={0.1}
                />
              </BreakoutTile>
            </li>
          ))}
        </ul>
      </Section>

      <BrandMarquee surface disclaimer />

      <Supplies />

      <Section theme="light" tint labelledBy="process-title">
        <SectionHead eyebrow={howItWorks.eyebrow} title={howItWorks.h2} id="process-title" />
        <div className="mt-[calc(var(--s-section-gap)*0.55)]">
          <PulseSteps steps={howItWorks.steps} />
        </div>
      </Section>

      <Section theme="dark" labelledBy="why-title">
        <SectionHead eyebrow={whySell.eyebrow} title={whySell.h2} id="why-title" />
        <div className="mt-[calc(var(--s-section-gap)*0.45)]">
          <StepCards items={cards} variant="outline" />
        </div>
      </Section>

      <FormSection
        id={offer.id}
        kind="offer"
        eyebrow={offer.eyebrow}
        h2={offer.h2}
        lead={offer.lead}
        photo={offer.photo}
      />

      <FaqSection id={faq.id} eyebrow={faq.eyebrow} h2={faq.h2} items={faq.items} />
    </>
  );
}
