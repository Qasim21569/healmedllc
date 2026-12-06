import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { imageAspect } from "@/lib/public-files";

/**
 * Brand logos are official files Qasim adds to /public/brand/. A missing
 * file is not a failure (the strip shows the name as text); this lists them.
 */
describe("brand logos", () => {
  it("lists missing logo files (warning only)", () => {
    const missing = site.brands.items.filter(
      (b) => !existsSync(join(process.cwd(), "public", b.logo.replace(/^\//, ""))),
    );
    if (missing.length > 0) {
      console.warn(
        `[brands] ${missing.length} logo file(s) missing, shown as text: ` +
          missing.map((b) => `${b.name} (${b.logo})`).join(", "),
      );
    }
    expect(site.brands.items.every((b) => /^\/brand\/.+\.(svg|png)$/.test(b.logo))).toBe(true);
  });

  it("reads an aspect ratio from every logo file that exists (SVG and PNG)", () => {
    for (const b of site.brands.items) {
      if (!existsSync(join(process.cwd(), "public", b.logo.replace(/^\//, "")))) continue;
      const aspect = imageAspect(b.logo);
      expect(aspect, b.name).toBeGreaterThan(0.5);
      expect(aspect, b.name).toBeLessThan(12);
    }
  });
});
