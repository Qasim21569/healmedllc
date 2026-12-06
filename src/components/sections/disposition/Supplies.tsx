import { disposition } from "@/content/disposition";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskText } from "@/components/ui/MaskText";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";

/**
 * Disposition "In-date supplies" (brand, CHANGES-BATCH-3 §5): why HEAL buys
 * in-date supplies, what qualifies, and a CTA to the offer form. Photo 25 on
 * the right with the I3 wipe. Home's supplies card links here (#supplies).
 */
export function Supplies() {
  const { supplies } = disposition;
  return (
    <Section theme="brand" id={supplies.id} labelledBy="supplies-title">
      <div className="grid grid-cols-1 gap-x-gutter gap-y-12 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div className="flex flex-col gap-8">
          <Eyebrow>{supplies.eyebrow}</Eyebrow>
          <MaskText as="h2" id="supplies-title" className="type-h2 text-ink" lines={supplies.h2} />
          <MaskText
            as="p"
            className="type-lead max-w-[44ch] text-body"
            lines={supplies.body}
            delay={0.1}
          />
          <Reveal delay={0.15} className="flex flex-col gap-4">
            <p className="type-eyebrow text-muted">{supplies.listLabel}</p>
            <ul className="border-t border-hairline">
              {supplies.list.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-hairline py-3 type-body text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-current"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <MaskText as="p" className="type-small text-muted" lines={supplies.note} />
          </Reveal>
          <Reveal delay={0.2}>
            <Button href={supplies.cta.href} icon="arrow-down">
              {supplies.cta.label}
            </Button>
          </Reveal>
        </div>
        <RevealImage className="aspect-[4/5] rounded-image">
          <Photo id={supplies.photo} fill sizes="(min-width: 768px) 45vw, 100vw" />
        </RevealImage>
      </div>
    </Section>
  );
}
