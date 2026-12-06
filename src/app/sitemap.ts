import type { MetadataRoute } from "next";
import { seo, type RouteKey } from "@/content/seo";
import { SITE_URL } from "@/lib/seo";

/** CHANGES-BATCH-3 §10.5. Anything not listed keeps 0.7. */
const priority: Partial<Record<RouteKey, number>> = {
  "/": 1,
  "/asset-disposition": 0.9,
  "/service": 0.8,
  "/service/professional-services": 0.8,
  "/service/biomedical-equipment-management": 0.8,
  "/service/rural-healthcare": 0.8,
  "/heal365": 0.7,
  "/privacy": 0.2,
  "/terms": 0.2,
};

export default function sitemap(): MetadataRoute.Sitemap {
  // The site is static, so the build date is when every page last changed.
  const lastModified = new Date();
  return (Object.keys(seo) as RouteKey[]).map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: priority[route] ?? 0.7,
  }));
}
