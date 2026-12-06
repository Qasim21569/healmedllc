import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "@/content/site";

/**
 * Brand logos are official files Qasim adds to /public/brands/. A missing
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
    expect(site.brands.items.every((b) => b.logo.startsWith("/brands/"))).toBe(true);
  });
});
