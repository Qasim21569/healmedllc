import { service, type ServiceItem, type ServicePage } from "@/content/service";
import type { Lines } from "@/content/types";
import { Section } from "@/components/layout/Section";
import { FormSection } from "@/components/sections/FormSection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { StepCards } from "@/components/sections/StepCards";
import { BreakoutTile } from "@/components/ui/BreakoutTile";
import { Button } from "@/components/ui/Button";
import { MaskText } from "@/components/ui/MaskText";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";

/** Service hub "Our services" (light): one I5 card per category page. */
export function ServiceCategories() {
  const { categories } = service;
  return (
    <Section theme="light" id={categories.id} labelledBy="services-title">
      <SectionHead eyebrow={categories.eyebrow} title={categories.h2} id="services-title" />
      <ul className="mt-[calc(var(--s-section-gap)*0.45)] grid grid-cols-1 gap-x-gutter gap-y-12 md:grid-cols-3">
        {categories.pages.map((page, i) => (
          <li key={page.slug}>
            <BreakoutTile
              title={page.title}
              photo={page.cardPhoto}
              href={`/service/${page.slug}`}
              sizes="(min-width: 768px) 30vw, 100vw"
              delay={i * 0.08}
              scan
              titleClassName="type-h3"
            >
              <MaskText as="p" className="type-body text-body" lines={page.summary} delay={0.1} />
            </BreakoutTile>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Rows on a dark band: title · description, hairlines between (no numbers). */
function Rows({
  eyebrow,
  h2,
  items,
  id,
}: {
  eyebrow: string;
  h2: Lines;
  items: readonly ServiceItem[];
  id: string;
}) {
  return (
    <Section theme="dark" labelledBy={id}>
      <SectionHead eyebrow={eyebrow} title={h2} id={id} />
      <ul className="mt-[calc(var(--s-section-gap)*0.45)] border-t border-hairline">
        {items.map((row) => (
          <li
            key={row.title}
            className="grid grid-cols-1 items-baseline gap-x-gutter gap-y-3 border-b border-hairline py-[calc(var(--s-section-gap)*0.22)] md:grid-cols-[1fr_1fr]"
          >
            <MaskText as="h3" className="type-h2 text-ink" lines={[row.title]} />
            <MaskText
              as="p"
              className="type-body max-w-[40ch] text-body"
              lines={row.body}
              delay={0.1}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Service hub "How we help" (dark). */
export function HowWeHelp() {
  const { howWeHelp } = service;
  return (
    <Rows eyebrow={howWeHelp.eyebrow} h2={howWeHelp.h2} items={howWeHelp.rows} id="help-title" />
  );
}

/** Biomedical equipment management: equipment cards (I5 + T10 scan), then the banner. */
function EquipmentCards() {
  const { equipment } = service;
  return (
    <Section theme="light" id={equipment.id} labelledBy="equipment-title">
      <SectionHead eyebrow={equipment.eyebrow} title={equipment.h2} id="equipment-title" />
      <ul className="mt-[calc(var(--s-section-gap)*0.45)] grid grid-cols-1 gap-x-gutter gap-y-12 md:grid-cols-3">
        {equipment.cards.map((card, i) => (
          <li key={card.title}>
            <BreakoutTile
              title={card.title}
              photo={card.photo}
              sizes="(min-width: 768px) 30vw, 100vw"
              delay={i * 0.08}
              scan
              titleClassName="type-h3"
            >
              <MaskText as="p" className="type-body text-body" lines={card.body} delay={0.1} />
              {card.spec && <span className="type-eyebrow text-muted">{card.spec}</span>}
            </BreakoutTile>
          </li>
        ))}
      </ul>

      <Reveal className="mt-[calc(var(--s-section-gap)*0.45)] flex flex-col gap-6 rounded-card border border-dashed border-control p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex flex-col gap-2">
          <p className="type-h3 text-ink">{equipment.banner.title}</p>
          <MaskText as="p" className="type-body text-body" lines={equipment.banner.body} />
        </div>
        <Button href={equipment.banner.cta.href} variant="outline">
          {equipment.banner.cta.label}
        </Button>
      </Reveal>
    </Section>
  );
}

/** Professional services: proof of work. Renders nothing until real examples exist. */
function ProofOfWork() {
  const proof = service.proofOfWork;
  if (!proof) return null;
  return (
    <Section theme="light" labelledBy="proof-title">
      <SectionHead eyebrow={proof.eyebrow} title={proof.h2} id="proof-title" />
      <ul className="mt-[calc(var(--s-section-gap)*0.45)] grid grid-cols-1 gap-x-gutter gap-y-12 md:grid-cols-3">
        {proof.items.map((item) => (
          <li key={item.title} className="flex flex-col gap-4">
            <RevealImage className="aspect-[4/5] rounded-image">
              <Photo id={item.photo} fill sizes="(min-width: 768px) 30vw, 100vw" />
            </RevealImage>
            <MaskText as="h3" className="type-h3 text-ink" lines={[item.title]} />
            <MaskText as="p" className="type-body text-body" lines={item.body} delay={0.1} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/**
 * One service category page. Rhythm: brand (hero) → light (included) →
 * [light extras] → dark (steps) → surface (request) → (brand footer).
 * The request form opens with this page's service selected.
 */
export function ServiceCategoryPage({ page }: { page: ServicePage }) {
  const { request } = service;
  return (
    <>
      <PageHero content={page.hero} />

      <Section theme="light" id="included" labelledBy="included-title">
        <SectionHead eyebrow={page.included.eyebrow} title={page.included.h2} id="included-title" />
        <div className="mt-[calc(var(--s-section-gap)*0.45)]">
          <StepCards items={page.included.items} variant="outline" />
        </div>
      </Section>

      {page.slug === "biomedical-equipment-management" && <EquipmentCards />}
      {page.slug === "professional-services" && <ProofOfWork />}

      <Rows
        eyebrow={page.steps.eyebrow}
        h2={page.steps.h2}
        items={page.steps.items}
        id="steps-title"
      />

      <FormSection
        id={request.id}
        kind="service"
        eyebrow={request.eyebrow}
        h2={request.h2}
        lead={request.lead}
        defaults={{ serviceType: page.title }}
      />
    </>
  );
}
