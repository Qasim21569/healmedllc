import { service } from "@/content/service";
import { FormSection } from "@/components/sections/FormSection";
import { PageHero } from "@/components/sections/PageHero";
import { HowWeHelp, ServiceCategories } from "@/components/sections/service/ServiceSections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/service");

/**
 * Service hub (client call, 2026-11-28): three category cards, each opening
 * its own page. No signature. Rhythm: brand → light → dark → surface → (brand footer).
 */
export default function Page() {
  return (
    <>
      <PageHero content={service.hero} />
      <ServiceCategories />
      <HowWeHelp />
      <FormSection
        id={service.request.id}
        kind="service"
        eyebrow={service.request.eyebrow}
        h2={service.request.h2}
        lead={service.request.lead}
      />
    </>
  );
}
