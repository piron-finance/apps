import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DOCS_URL } from "@/components/marketing/links";
import { Container, SectionHeading } from "@/components/marketing/kit";

// In the order they happen over a pool's life.
const ACTIONS = [
  ["Launch", "Create the pool and publish its terms"],
  ["Fund", "Close funding and draw capital to invest"],
  ["Run", "Record instruments, coupons and valuations"],
  ["Repay", "Return capital and income to the pool"],
  ["Settle", "Settle maturities and pay out withdrawals"],
] as const;

export function IssuersSection() {
  return (
    <section id="issuers" className="border-t border-border bg-surface-sunken py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="For issuers and managers" title="Launch a product, then run it.">
            Most of the work in fixed income happens after the money arrives. Piron&apos;s
            console covers it. Each action is a signed onchain transaction, so there is
            always a record of who did what, and when.
          </SectionHeading>
          <Link
            href={DOCS_URL}
            target="_blank"
            rel="noreferrer"
            className="focus-ring group mt-7 inline-flex items-center gap-1.5 rounded text-[14px] font-medium text-brand-ink"
          >
            Read the docs
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ol className="panel self-start">
          {ACTIONS.map(([stage, action]) => (
            <li
              key={stage}
              className="grid grid-cols-[88px_1fr] items-baseline gap-4 border-b border-border-subtle px-5 py-4 last:border-b-0 sm:grid-cols-[112px_1fr] sm:px-6"
            >
              <span className="eyebrow">{stage}</span>
              <span className="text-[14.5px] text-foreground">{action}</span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
