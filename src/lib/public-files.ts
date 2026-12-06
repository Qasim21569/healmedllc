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

/** PNG width / height from the IHDR chunk (bytes 16 to 23). */
function pngAspect(file: Buffer): number | null {
  const signature = "89504e470d0a1a0a";
  if (file.length < 24 || file.subarray(0, 8).toString("hex") !== signature) return null;
  const w = file.readUInt32BE(16);
  const h = file.readUInt32BE(20);
  return w > 0 && h > 0 ? w / h : null;
}

/** SVG width / height from the root viewBox, else its width/height attributes. */
function svgAspect(svg: string): number | null {
  const root = svg.match(/<svg\b[^>]*>/i)?.[0] ?? "";
  const viewBox = root.match(
    /viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i,
  );
  const w = Number(viewBox?.[1] ?? root.match(/\swidth\s*=\s*["']([\d.]+)/i)?.[1]);
  const h = Number(viewBox?.[2] ?? root.match(/\sheight\s*=\s*["']([\d.]+)/i)?.[1]);
  return w > 0 && h > 0 ? w / h : null;
}

/**
 * Width / height of an image in /public (SVG or PNG), `null` if the file is
 * missing, another format or unreadable. Used to size logos without layout
 * shift.
 */
export function imageAspect(src: string): number | null {
  if (!publicFileExists(src)) return null;
  const file = readFileSync(abs(src));
  if (/\.png$/i.test(src)) return pngAspect(file);
  if (/\.svg$/i.test(src)) return svgAspect(file.toString("utf8"));
  return null;
}
