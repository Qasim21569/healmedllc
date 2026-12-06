import { service } from "@/content/service";
import { FormSection } from "@/components/sections/FormSection";
import { PageHero } from "@/components/sections/PageHero";
import {
  HowWeHelp,
  ServiceCategories,
  ServiceHubFaq,
  ServiceOverview,
} from "@/components/sections/service/ServiceSections";
import { JsonLd } from "@/components/ui/JsonLd";
import { service as serviceLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/service");

/**
 * Service hub: overview paragraph, three category cards (each opening its own
 * page), how we help, FAQ and the request form. No signature. Rhythm:
 * brand → light → surface → dark → light → surface → (brand footer).
 */
export default function Page() {
  return (
    <>
      <JsonLd
        data={serviceLd({
          name: "Biomedical equipment service",
          serviceType: "Biomedical equipment service",
          description: service.overview.body,
          path: "/service",
        })}
      />
      <PageHero content={service.hero} />
      <ServiceOverview />
      <ServiceCategories />
      <HowWeHelp />
      <ServiceHubFaq />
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
