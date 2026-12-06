import { describe, expect, it } from "vitest";
import { seo, type RouteKey } from "@/content/seo";
import {
  breadcrumbs,
  faqPage,
  jsonLdScript,
  localBusiness,
  service,
  webApplication,
} from "@/lib/jsonld";
import { pageMetadata, rootMetadata } from "@/lib/seo";

describe("seo", () => {
  it("uses the title template everywhere except Home", () => {
    expect(rootMetadata.title).toMatchObject({ template: "%s | Heal Med LLC" });
    expect(pageMetadata("/").title).toEqual({
      absolute: "HEAL · Medical Equipment Disposition, Service and Planning",
    });
    expect(pageMetadata("/service").title).toBe(seo["/service"].title);
  });

  it("gives every route a description, canonical and share image", () => {
    for (const route of Object.keys(seo) as RouteKey[]) {
      const m = pageMetadata(route);
      expect(m.description, route).toBeTruthy();
      expect(m.alternates?.canonical, route).toBe(route);
      expect(JSON.stringify(m.openGraph), route).toContain("/opengraph-image");
    }
  });

  it("keeps every description under 160 characters", () => {
    for (const [route, entry] of Object.entries(seo)) {
      expect(entry.description.length, route).toBeLessThan(160);
    }
  });
});

describe("json-ld", () => {
  it("names the business HEAL with legalName Heal Med LLC", () => {
    const lb = localBusiness();
    expect(lb.name).toBe("HEAL");
    expect(lb.legalName).toBe("Heal Med LLC");
    expect(lb).not.toHaveProperty("sameAs"); // no social URLs yet; store dashboards stay out
    expect(lb.areaServed).toEqual({ "@type": "Country", name: "United States" });
    expect(lb.knowsAbout).toContain("in-date medical supplies");
  });

  it("builds Service, BreadcrumbList and WebApplication", () => {
    const s = service({
      name: "Rural healthcare",
      serviceType: "Rural healthcare",
      description: { desktop: ["Line one", "line two."] },
      path: "/service/rural-healthcare",
    });
    expect(s["@type"]).toBe("Service");
    expect(s.description).toBe("Line one line two.");
    expect(s.provider["@id"]).toMatch(/#business$/);
    expect(s.url).toMatch(/\/service\/rural-healthcare$/);

    const b = breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Service", path: "/service" },
      { name: "Rural healthcare" },
    ]);
    expect(b["@type"]).toBe("BreadcrumbList");
    expect(b.itemListElement.map((i) => i.position)).toEqual([1, 2, 3]);
    expect(b.itemListElement[2]).not.toHaveProperty("item");

    const w = webApplication();
    expect(w).toMatchObject({ "@type": "WebApplication", name: "Heal365", operatingSystem: "Web" });
    expect(w).not.toHaveProperty("offers");
  });

  it("escapes < so the script tag can't be closed early", () => {
    expect(jsonLdScript({ a: "</script>" })).not.toContain("</script>");
  });

  it("only includes answered FAQ items", () => {
    const page = faqPage([
      { question: "Q1", answer: { desktop: ["A1"] } },
      { question: "Q2", answer: null },
    ]);
    expect(page.mainEntity).toHaveLength(1);
  });
});
