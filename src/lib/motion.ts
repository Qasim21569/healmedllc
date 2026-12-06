/** The only easing on the site (CLAUDE.md rule 4). */
export const EASE = [0.24, 0.43, 0.15, 0.97] as const;

/**
 * End state of the line-mask reveals (MaskText, SwapMaskText). Not
 * `inset(0)`: that clips each line to its own line box, and headlines set
 * below line-height 1 (display 0.95, mega 0.8) have descenders (g, y, p, j)
 * and ascenders that reach outside it, so they were cut. Negative insets open
 * the clip well past the glyphs while staying interpolable from the hidden
 * `inset(0% 0% 100% 0%)` state.
 */
export const CLIP_OPEN = "inset(-40% -10% -60% -10%)";

/**
 * Clamped linear map, for scroll-linked values. Use it inside a function-form
 * `useTransform(progress, (p) => mapRange(p, [a, b], [c, d]))` rather than the
 * array form: motion 12 hands array-form opacity transforms to a native
 * ViewTimeline and drops the input range (the fade runs over the whole section).
 */
export function mapRange(
  value: number,
  [inMin, inMax]: readonly [number, number],
  [outMin, outMax]: readonly [number, number],
): number {
  const t = Math.min(1, Math.max(0, (value - inMin) / (inMax - inMin)));
  return outMin + (outMax - outMin) * t;
}
