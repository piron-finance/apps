import type { ReactNode } from "react";

/**
 * Each product type owns a colour, as in the app's pool cards: flexible is the brand
 * green, fixed is blue, term deals are amber. A visitor who learns them here sees the
 * same colours on the markets page.
 */
export const KIND = {
  flexible: {
    label: "Flexible yield",
    chip: "bg-brand-soft text-brand-ink",
    bar: "bg-brand",
  },
  fixed: {
    label: "Fixed yield",
    chip: "bg-info-soft text-info",
    bar: "bg-info",
  },
  term: {
    label: "Term deal",
    chip: "bg-warning-soft text-warning",
    bar: "bg-warning",
  },
} as const;

export type Kind = keyof typeof KIND;

export function KindChip({ kind }: { kind: Kind }) {
  return (
    <span
      className={`inline-flex rounded-sm px-2 py-1 text-[11.5px] font-medium leading-none ${KIND[kind].chip}`}
    >
      {KIND[kind].label}
    </span>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/** Eyebrow, heading and one paragraph: how every section on the page opens. */
export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-[640px]">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-balance text-[30px] font-semibold leading-[1.1] tracking-display text-foreground sm:text-[38px]">
        {title}
      </h2>
      {children ? (
        <div className="mt-4 text-pretty text-[16px] leading-[1.65] text-muted-foreground">
          {children}
        </div>
      ) : null}
    </div>
  );
}
