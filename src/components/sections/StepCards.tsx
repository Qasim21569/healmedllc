import type { Cta, Lines } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { MaskText } from "@/components/ui/MaskText";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { cn } from "@/lib/utils";

const cols = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-3 xl:grid-cols-5",
} as const;

/** A card: title, optional body (some steps are title only), optional link. */
export type CardItem = { title: string; body?: Lines; link?: Cta };

/**
 * Card row used by Planning "How it works" (surface cards), Disposition "Why
 * sell" and the service pages (outlined cards). A brand dot marks each card
 * (numerals removed, client call 2026-11-28); title and body sit at the
 * bottom. Cards Reveal (T2); copy MaskText.
 */
export function StepCards({
  items,
  variant = "surface",
  columns,
}: {
  items: readonly CardItem[];
  variant?: "surface" | "outline";
  /** Desktop columns; defaults to 3 for three items, else 4. */
  columns?: keyof typeof cols;
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-1 gap-gutter md:grid-cols-2",
        cols[columns ?? (items.length === 3 ? 3 : 4)],
      )}
    >
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item.title}
          delay={i * 0.08}
          className={cn(
            "flex min-h-[calc(280*var(--multiplier))] flex-col gap-4 rounded-card p-[calc(28*var(--multiplier))] max-md:p-6",
            variant === "surface" ? "bg-surface" : "border border-hairline",
          )}
        >
          <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
          <MaskText as="h3" className="mt-auto type-h3 text-ink" lines={[item.title]} />
          {item.body && (
            <MaskText as="p" className="type-body text-body" lines={item.body} delay={0.1} />
          )}
          {item.link && (
            <SmartLink
              href={item.link.href}
              external={item.link.external}
              className="group/link inline-flex w-fit min-h-11 items-center gap-2 type-small text-ink underline-offset-4 hover:underline"
            >
              {item.link.label}
              <Icon
                name="arrow"
                className="text-brand transition-transform duration-300 ease-heal group-hover/link:translate-x-1"
              />
            </SmartLink>
          )}
        </Reveal>
      ))}
    </ul>
  );
}
