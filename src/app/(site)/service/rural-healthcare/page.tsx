import { getServicePage } from "@/content/service";
import { ServiceCategoryPage } from "@/components/sections/service/ServiceSections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/service/rural-healthcare");

export default function Page() {
  return <ServiceCategoryPage page={getServicePage("rural-healthcare")} />;
}
