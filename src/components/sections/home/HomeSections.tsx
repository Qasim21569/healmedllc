import { home } from "@/content/home";
import { storeCtas } from "@/content/site";
import { Section } from "@/components/layout/Section";
import { BreakoutTile } from "@/components/ui/BreakoutTile";
import { Button } from "@/components/ui/Button";
import { PulseSteps } from "@/components/ui/PulseSteps";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskText } from "@/components/ui/MaskText";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";

/**
 * Home HEAL 365 promo (brand), in the old "We buy" slot (client call,
 * 2026-11-28). Big wordmark left; h2, body and button right. The button goes
 * to Contact until the portal URL is set in `home.heal365.url`.
 */
export function Heal365() {
  const { heal365 } = home;
  return (
    <Section theme="brand" labelledBy="heal365-title">
      <div className="grid grid-cols-1 gap-x-gutter gap-y-10 md:grid-cols-[1fr_1fr] md:items-end">
        <div className="flex flex-col gap-6">
          <Eyebrow>{heal365.eyebrow}</Eyebrow>
          <MaskText as="p" className="type-display text-ink" lines={[heal365.wordmark]} />
        </div>
        <div className="flex flex-col gap-6">
          <MaskText as="h2" id="heal365-title" className="type-h2 text-ink" lines={heal365.h2} />
          <MaskText
            as="p"
            className="type-lead max-w-[42ch] text-body"
            lines={heal365.body}
            delay={0.1}
          />
          <Reveal delay={0.2}>
            {heal365.url ? (
              <Button href={heal365.url} external icon="arrow-up-right">
                {heal365.ctaLive}
              </Button>
            ) : (
              <Button href={heal365.cta.href}>{heal365.cta.label}</Button>
            )}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/** Home lifecycle (light + tint band): T4 pulse line, four steps. */
export function Lifecycle() {
  const { lifecycle } = home;
  return (
    <Section theme="light" tint labelledBy="lifecycle-title">
      <SectionHead eyebrow={lifecycle.eyebrow} title={lifecycle.h2} id="lifecycle-title" />
      <div className="mt-[calc(var(--s-section-gap)*0.55)]">
        <PulseSteps steps={lifecycle.steps} />
      </div>
    </Section>
  );
}

/** Home shop (light, surface): store buttons once URLs exist, three I5 tiles. */
export function HomeShop() {
  const { shop } = home;
  const stores = storeCtas(shop.storeLabels);
  return (
    <Section theme="light" surface labelledBy="home-shop-title">
      <SectionHead eyebrow={shop.eyebrow} title={shop.h2} id="home-shop-title">
        {stores.length > 0 &&
          stores.map((cta, i) => (
            <Button
              key={cta.href}
              href={cta.href}
              external
              variant={i === 0 ? "primary" : "outline"}
            >
              {cta.label}
            </Button>
          ))}
      </SectionHead>
      <ul className="-mx-margin-edge mt-[calc(var(--s-section-gap)*0.45)] flex snap-x snap-mandatory gap-gutter overflow-x-auto px-margin-edge pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
        {shop.tiles.map((tile, i) => (
          <li key={tile.title} className="w-[72%] shrink-0 snap-start md:w-auto">
            <BreakoutTile {...tile} sizes="(min-width: 768px) 30vw, 72vw" delay={i * 0.08} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
