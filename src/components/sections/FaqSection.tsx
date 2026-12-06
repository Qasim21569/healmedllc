import type { FaqItem, Lines } from "@/content/types";
import { Section } from "@/components/layout/Section";
import Accordion from "@/components/ui/Accordion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { MaskText } from "@/components/ui/MaskText";
import { SmartLink } from "@/components/ui/SmartLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqPage } from "@/lib/jsonld";

/**
 * FAQ (light): eyebrow + h2 left, T7 accordion right (first row open), and
 * the page's FAQPage JSON-LD. Items with a `null` answer render nothing. An
 * answer can end with a link (e.g. "See Asset Disposition").
 */
export function FaqSection({
  id,
  eyebrow,
  h2,
  items,
  surface = false,
}: {
  id: string;
  eyebrow: string;
  h2: Lines;
  items: readonly FaqItem[];
  surface?: boolean;
}) {
  const answered = items.filter((item) => item.answer !== null);
  if (answered.length === 0) return null;
  return (
    <Section theme="light" surface={surface} labelledBy={`${id}-title`}>
      <JsonLd data={faqPage(answered)} />
      <div className="grid grid-cols-1 gap-x-gutter gap-y-10 md:grid-cols-[1fr_1.9fr]">
        <div className="flex flex-col gap-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <MaskText as="h2" id={`${id}-title`} className="type-h2 text-ink" lines={h2} />
        </div>
        <Accordion
          defaultOpen={0}
          items={answered.map((item) => ({
            title: item.question,
            body: (
              <div className="flex flex-col gap-4">
                <MaskText as="p" className="type-body max-w-[52ch]" lines={item.answer!} />
                {item.link && (
                  <SmartLink
                    href={item.link.href}
                    external={item.link.external}
                    className="group/link inline-flex w-fit items-center gap-2 type-small text-ink underline-offset-4 hover:underline"
                  >
                    {item.link.label}
                    <Icon
                      name="arrow"
                      className="text-brand transition-transform duration-300 ease-heal group-hover/link:translate-x-1"
                    />
                  </SmartLink>
                )}
              </div>
            ),
          }))}
        />
      </div>
    </Section>
  );
}
