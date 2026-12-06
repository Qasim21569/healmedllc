import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Build-time checks on files in /public, for assets Qasim adds by hand
 * (brand logos, Heal365 screenshots). Server components only.
 */
const abs = (src: string) => join(process.cwd(), "public", src.replace(/^\//, ""));

/** True when `/public${src}` exists. */
export function publicFileExists(src: string): boolean {
  return existsSync(abs(src));
}

/** Width / height from an SVG's viewBox (or width/height attributes), `null` if unreadable. */
export function svgAspect(src: string): number | null {
  if (!publicFileExists(src)) return null;
  const svg = readFileSync(abs(src), "utf8");
  const viewBox = svg.match(
    /viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i,
  );
  const w = Number(viewBox?.[1] ?? svg.match(/\bwidth\s*=\s*["']([\d.]+)/i)?.[1]);
  const h = Number(viewBox?.[2] ?? svg.match(/\bheight\s*=\s*["']([\d.]+)/i)?.[1]);
  return w > 0 && h > 0 ? w / h : null;
}
