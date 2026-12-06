import {
  getServicePage,
  service,
  type RelatedKey,
  type ServiceItem,
  type ServicePage,
} from "@/content/service";
import type { Lines } from "@/content/types";
import { Section } from "@/components/layout/Section";
import { FaqSection } from "@/components/sections/FaqSection";
import { FormSection } from "@/components/sections/FormSection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { StepCards } from "@/components/sections/StepCards";
import { BreakoutTile } from "@/components/ui/BreakoutTile";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { MaskText } from "@/components/ui/MaskText";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { JsonLd } from "@/components/ui/JsonLd";
import { SmartLink } from "@/components/ui/SmartLink";
import { service as serviceLd } from "@/lib/jsonld";
import { cn } from "@/lib/utils";

const gap = "mt-[calc(var(--s-section-gap)*0.45)]";

/** Wrapped chip list (equipment, audiences). Plain text, no links. */
function Chips({ items, label }: { items: readonly string[]; label?: string }) {
  return (
    <Reveal className="flex flex-col gap-5">
      {label && <p className="type-eyebrow text-muted">{label}</p>}
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-hairline px-4 py-2 type-small text-ink"
          >
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

/** Three titled points in a row, brand dot above each. Body optional. */
function Points({ items }: { items: readonly ServiceItem[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-gutter gap-y-10 md:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.title} className="flex flex-col gap-4 border-t border-hairline pt-6">
          <Reveal delay={i * 0.08}>
            <span aria-hidden="true" className="block size-2 rounded-full bg-brand" />
          </Reveal>
          <MaskText as="h3" className="type-h3 text-ink" lines={[item.title]} delay={i * 0.08} />
          {item.body && (
            <MaskText
              as="p"
              className="type-body max-w-[40ch] text-body"
              lines={item.body}
              delay={i * 0.08 + 0.1}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ hub -- */

/** Service hub overview: the main SEO paragraph under the hero (light). */
export function ServiceOverview() {
  const { overview } = service;
  return (
    <Section theme="light" label={overview.eyebrow}>
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-[1fr_1.9fr]">
        <Eyebrow>{overview.eyebrow}</Eyebrow>
        <MaskText as="p" className="type-h3 max-w-[28ch] text-ink" lines={overview.body} />
      </div>
    </Section>
  );
}

/** Service hub "Our services" (surface): one I5 card per category page. */
export function ServiceCategories() {
  const { categories } = service;
  return (
    <Section theme="light" surface id={categories.id} labelledBy="services-title">
      <SectionHead eyebrow={categories.eyebrow} title={categories.h2} id="services-title" />
      <ul className={cn(gap, "grid grid-cols-1 gap-x-gutter gap-y-12 md:grid-cols-3")}>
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

/** Service hub "How we help" (dark): title · description rows, hairlines between. */
export function HowWeHelp() {
  const { howWeHelp } = service;
  return (
    <Section theme="dark" labelledBy="help-title">
      <SectionHead eyebrow={howWeHelp.eyebrow} title={howWeHelp.h2} id="help-title" />
      <ul className={cn(gap, "border-t border-hairline")}>
        {howWeHelp.rows.map((row) => (
          <li
            key={row.title}
            className="grid grid-cols-1 items-baseline gap-x-gutter gap-y-3 border-b border-hairline py-[calc(var(--s-section-gap)*0.22)] md:grid-cols-[1fr_1fr]"
          >
            <MaskText as="h3" className="type-h2 text-ink" lines={[row.title]} />
            {row.body && (
              <MaskText
                as="p"
                className="type-body max-w-[40ch] text-body"
                lines={row.body}
                delay={0.1}
              />
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Service hub FAQ (light) with FAQPage JSON-LD. */
export function ServiceHubFaq() {
  const { faq } = service;
  return <FaqSection id={faq.id} eyebrow={faq.eyebrow} h2={faq.h2} items={faq.items} />;
}

/* ------------------------------------------------------------ sub-pages -- */

/** Overview (light): eyebrow + h2 + lead paragraph left, "At a glance" right. */
function Overview({ page }: { page: ServicePage }) {
  const { overview } = page;
  return (
    <Section theme="light" labelledBy="overview-title">
      <SectionHead eyebrow={overview.eyebrow} title={overview.h2} id="overview-title" />
      <div className={cn(gap, "grid grid-cols-1 gap-x-gutter gap-y-12 md:grid-cols-[1fr_1.9fr]")}>
        <div aria-hidden="true" className="max-md:hidden" />
        <div className="grid grid-cols-1 gap-x-gutter gap-y-10 lg:grid-cols-[1.6fr_1fr]">
          <MaskText as="p" className="type-lead text-body" lines={overview.body} />
          <Reveal className="flex flex-col gap-4">
            <p className="type-eyebrow text-muted">{service.glanceLabel}</p>
            <ul className="border-t border-hairline">
              {overview.glance.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-hairline py-3 type-body text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-brand"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/** Biomedical: equipment cards (I5 + T10 scan), the wider list, then the banner. */
function EquipmentCards({ more }: { more: readonly string[] }) {
  const { equipment } = service;
  return (
    <Section theme="light" id={equipment.id} labelledBy="equipment-title">
      <SectionHead eyebrow={equipment.eyebrow} title={equipment.h2} id="equipment-title" />
      <ul className={cn(gap, "grid grid-cols-1 gap-x-gutter gap-y-12 md:grid-cols-3")}>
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

      <div className={gap}>
        <Chips items={more} />
      </div>

      <Reveal className="mt-[calc(var(--s-section-gap)*0.35)] flex flex-col gap-6 rounded-card border border-dashed border-control p-6 md:flex-row md:items-center md:justify-between md:p-8">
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

/** A light band of three points under a section head (staffing, coverage). */
function PointsBand({
  id,
  eyebrow,
  h2,
  items,
  tint = false,
}: {
  id: string;
  eyebrow: string;
  h2: Lines;
  items: readonly ServiceItem[];
  tint?: boolean;
}) {
  return (
    <Section theme="light" tint={tint} labelledBy={`${id}-title`}>
      <SectionHead eyebrow={eyebrow} title={h2} id={`${id}-title`} />
      <div className={gap}>
        <Points items={items} />
      </div>
    </Section>
  );
}

/** Biomedical compliance band (surface, two columns, plain list, no logos). */
function Compliance({
  content,
}: {
  content: Extract<ServicePage["extra"], { kind: "biomedical" }>["compliance"];
}) {
  return (
    <Section theme="light" surface labelledBy="compliance-title">
      <div className="grid grid-cols-1 gap-x-gutter gap-y-10 md:grid-cols-[1fr_1.9fr]">
        <div className="flex flex-col gap-6">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <MaskText as="h2" id="compliance-title" className="type-h2 text-ink" lines={content.h2} />
        </div>
        <div className="grid grid-cols-1 gap-x-gutter gap-y-8 lg:grid-cols-[1.6fr_1fr]">
          <MaskText as="p" className="type-lead text-body" lines={content.body} />
          <Reveal>
            <ul className="border-t border-hairline">
              {content.list.map((item) => (
                <li key={item} className="border-b border-hairline py-3 type-body text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/**
 * Professional services "Work we do" (tint): a 21:9 lead photo with I4, then
 * five 4:5 photos with I3, each titled. Stock photos showing the kinds of
 * jobs HEAL does; the chip list of equipment closes the band.
 */
function WorkWeDo({ installs }: { installs: { label: string; items: readonly string[] } }) {
  const proof = service.proofOfWork;
  const [lead, ...rest] = proof.items;
  return (
    <Section theme="light" tint labelledBy="proof-title">
      <SectionHead eyebrow={proof.eyebrow} title={proof.h2} id="proof-title" />
      <div className={cn(gap, "flex flex-col gap-4")}>
        <RevealImage className="aspect-[4/3] rounded-image md:aspect-[21/9]">
          <ResponsiveImage parallaxAmount={12} className="h-full">
            <Photo id={lead.photo} fill sizes="100vw" />
          </ResponsiveImage>
        </RevealImage>
        <WorkCaption title={lead.title} body={lead.body} />
      </div>
      <ul className="mt-12 grid grid-cols-1 gap-x-gutter gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
        {rest.map((item, i) => (
          <li key={item.title} className="flex flex-col gap-4">
            <RevealImage className="aspect-[4/5] rounded-image" delay={i * 0.06}>
              <Photo
                id={item.photo}
                fill
                sizes="(min-width: 1024px) 19vw, (min-width: 640px) 50vw, 100vw"
              />
            </RevealImage>
            <WorkCaption title={item.title} body={item.body} />
          </li>
        ))}
      </ul>
      <div className={gap}>
        <Chips label={installs.label} items={installs.items} />
      </div>
    </Section>
  );
}

function WorkCaption({ title, body }: { title: string; body: Lines }) {
  return (
    <div className="flex flex-col gap-2">
      <MaskText as="h3" className="type-h3 text-ink" lines={[title]} />
      <MaskText as="p" className="type-body text-body" lines={body} delay={0.1} />
    </div>
  );
}

/** Rural "Who it's for" (light): eyebrow + audience chips. */
function Audience({ content }: { content: { eyebrow: string; items: readonly string[] } }) {
  return (
    <Section theme="light" label={content.eyebrow}>
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-[1fr_1.9fr]">
        <Eyebrow>{content.eyebrow}</Eyebrow>
        <Chips items={content.items} />
      </div>
    </Section>
  );
}

function Extra({ extra }: { extra: ServicePage["extra"] }) {
  switch (extra.kind) {
    case "professional":
      return (
        <>
          <PointsBand
            id="staffing"
            eyebrow={extra.staffing.eyebrow}
            h2={extra.staffing.h2}
            items={extra.staffing.items}
          />
          <WorkWeDo installs={extra.installs} />
        </>
      );
    case "biomedical":
      return (
        <>
          <EquipmentCards more={extra.moreEquipment} />
          <PointsBand
            id="coverage"
            eyebrow={extra.coverage.eyebrow}
            h2={extra.coverage.h2}
            items={extra.coverage.items}
            tint
          />
          <Compliance content={extra.compliance} />
        </>
      );
    case "rural":
      return <Audience content={extra.audience} />;
  }
}

/** Related services: title, one line, arrow. */
function resolveRelated(key: RelatedKey): { title: string; line: Lines; href: string } {
  if (key === "asset-disposition" || key === "equipment-planning") {
    const t = service.relatedTargets[key];
    return { title: t.title, line: { desktop: [t.line] }, href: t.href };
  }
  const page = getServicePage(key);
  return { title: page.title, line: page.summary, href: `/service/${page.slug}` };
}

function Related({ keys }: { keys: readonly RelatedKey[] }) {
  return (
    <Section theme="light" label={service.relatedLabel}>
      <Eyebrow>{service.relatedLabel}</Eyebrow>
      <ul className="mt-[calc(var(--s-section-gap)*0.3)] grid grid-cols-1 gap-gutter md:grid-cols-3">
        {keys.map((key, i) => {
          const item = resolveRelated(key);
          return (
            <Reveal as="li" key={key} delay={i * 0.08}>
              <SmartLink
                href={item.href}
                className="group/rel flex h-full flex-col gap-3 rounded-card border border-hairline p-6 transition-colors duration-300 ease-heal hover:border-brand md:p-8"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="type-h3 text-ink">{item.title}</span>
                  <Icon
                    name="arrow"
                    className="shrink-0 text-brand transition-transform duration-300 ease-heal group-hover/rel:translate-x-1"
                  />
                </span>
                <MaskText as="span" className="type-body text-body" lines={item.line} delay={0.1} />
              </SmartLink>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}

/**
 * One service category page (CHANGES-BATCH-3 §4.1). Rhythm: brand (hero) →
 * light (overview) → surface (included) → page extras → dark (how it works)
 * → light (why) → surface (FAQ) → light (related) → surface (request).
 * The request form opens with this page's service selected.
 */
export function ServiceCategoryPage({ page }: { page: ServicePage }) {
  const { request } = service;
  return (
    <>
      <JsonLd
        data={serviceLd({
          name: page.title,
          serviceType: page.title,
          description: page.overview.body,
          path: `/service/${page.slug}`,
        })}
      />
      <PageHero content={page.hero} />
      <Overview page={page} />

      <Section theme="light" surface id="included" labelledBy="included-title">
        <SectionHead eyebrow={page.included.eyebrow} title={page.included.h2} id="included-title" />
        <div className={gap}>
          <StepCards items={page.included.items} variant="outline" columns={2} />
        </div>
      </Section>

      <Extra extra={page.extra} />

      <Section theme="dark" labelledBy="steps-title">
        <SectionHead eyebrow={page.steps.eyebrow} title={page.steps.h2} id="steps-title" />
        <div className={gap}>
          <StepCards items={page.steps.items} variant="outline" />
        </div>
      </Section>

      <Section theme="light" label={page.why.eyebrow}>
        <Eyebrow>{page.why.eyebrow}</Eyebrow>
        <div className="mt-[calc(var(--s-section-gap)*0.3)]">
          <Points items={page.why.items} />
        </div>
      </Section>

      <FaqSection
        id={`${page.slug}-faq`}
        eyebrow={page.faq.eyebrow}
        h2={page.faq.h2}
        items={page.faq.items}
        surface
      />

      <Related keys={page.related} />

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
