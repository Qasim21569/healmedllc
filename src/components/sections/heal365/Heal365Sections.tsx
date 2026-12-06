import Image from "next/image";
import { heal365 } from "@/content/heal365";
import { site } from "@/content/site";
import { Section } from "@/components/layout/Section";
import { FormSection } from "@/components/sections/FormSection";
import { SectionHead } from "@/components/sections/SectionHead";
import { StepCards } from "@/components/sections/StepCards";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { MaskText } from "@/components/ui/MaskText";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";
import { SmartLink } from "@/components/ui/SmartLink";
import { publicFileExists } from "@/lib/public-files";

/**
 * Hero visual: the portal overview in a framed window (browser chrome bar),
 * straddling into the next section. Until `/public/heal365/overview.webp`
 * exists, the usual 21:9 photo band with the fallback photo.
 */
export function Heal365HeroVisual() {
  const { screenshots } = heal365;
  const { overview } = screenshots;
  if (!publicFileExists(overview.src)) {
    return (
      <RevealImage className="relative aspect-[4/3] rounded-image md:aspect-[21/9]">
        <Photo id={screenshots.fallbackPhoto} fill sizes="100vw" />
      </RevealImage>
    );
  }
  return (
    <RevealImage className="relative mx-auto w-full overflow-hidden rounded-card border border-hairline bg-surface shadow-floating lg:w-[82%]">
      <span aria-hidden="true" className="flex items-center gap-1.5 px-4 py-3">
        <span className="size-2 rounded-full bg-muted/40" />
        <span className="size-2 rounded-full bg-muted/40" />
        <span className="size-2 rounded-full bg-muted/40" />
      </span>
      <Image
        src={overview.src}
        alt={screenshots.alt}
        width={overview.width}
        height={overview.height}
        sizes="(min-width: 1024px) 82vw, 100vw"
        preload
        className="block h-auto w-full"
      />
    </RevealImage>
  );
}

/** "What you see" (light): six outlined cards, three across. */
export function Heal365Features() {
  const { features } = heal365;
  return (
    <Section theme="light" labelledBy="features-title">
      <SectionHead eyebrow={features.eyebrow} title={features.h2} id="features-title" />
      <div className="mt-[calc(var(--s-section-gap)*0.45)]">
        <StepCards items={features.items} variant="outline" columns={3} />
      </div>
    </Section>
  );
}

/** "How it works" (dark): five step cards with dot markers. */
export function Heal365Steps() {
  const { howItWorks } = heal365;
  return (
    <Section theme="dark" labelledBy="heal365-steps-title">
      <SectionHead eyebrow={howItWorks.eyebrow} title={howItWorks.h2} id="heal365-steps-title" />
      <div className="mt-[calc(var(--s-section-gap)*0.45)]">
        <StepCards items={howItWorks.steps} variant="outline" columns={5} />
      </div>
    </Section>
  );
}

/** "Security" (light surface): text left, list right. */
export function Heal365Security() {
  const { security } = heal365;
  return (
    <Section theme="light" surface labelledBy="security-title">
      <div className="grid grid-cols-1 gap-x-gutter gap-y-10 md:grid-cols-[1fr_1.9fr]">
        <Eyebrow>{security.eyebrow}</Eyebrow>
        <div className="grid grid-cols-1 gap-x-gutter gap-y-10 lg:grid-cols-2 lg:items-end">
          <div className="flex flex-col gap-6">
            <MaskText
              as="h2"
              id="security-title"
              className="type-h2 text-ink"
              lines={security.h2}
            />
            <MaskText
              as="p"
              className="type-lead max-w-[42ch] text-body"
              lines={security.body}
              delay={0.1}
            />
          </div>
          <ul className="flex flex-col border-t border-hairline">
            {security.list.map((item, i) => (
              <Reveal
                as="li"
                key={item}
                delay={0.1 + i * 0.06}
                className="flex items-center gap-3 border-b border-hairline py-4 type-body text-ink"
              >
                <span aria-hidden="true" className="size-1.5 shrink-0 bg-brand" />
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/** "Request access" (tint, #access): the contact form with a hidden Heal365 topic. */
export function Heal365Access() {
  const { access } = heal365;
  return (
    <FormSection
      id={access.id}
      kind="contact"
      tint
      eyebrow={access.eyebrow}
      h2={access.h2}
      lead={access.lead}
      hidden={{ topic: "heal365" }}
      after={
        <p className="type-small text-body">
          {access.signIn.lead}{" "}
          <SmartLink
            href={site.heal365.signInUrl}
            external
            className="group/link inline-flex items-center gap-1.5 text-ink underline underline-offset-4"
          >
            {access.signIn.label}
            <Icon name="arrow-up-right" />
          </SmartLink>
        </p>
      }
    />
  );
}
