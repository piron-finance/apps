import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/components/marketing/links";
import { Container, KIND, KindChip, SectionHeading, type Kind } from "@/components/marketing/kit";

type Row = "holds" | "earns" | "out" | "suits";

const ROWS: { key: Row; label: string }[] = [
  { key: "holds", label: "What you hold" },
  { key: "earns", label: "How it earns" },
  { key: "out", label: "Getting out" },
  { key: "suits", label: "Best for" },
];

// Written from how the contracts behave, not how we would like them to sound: a
// managed pool's NAV can fall as well as rise, a term deal that misses its minimum is
// cancelled, and nobody leaves a funded term deal before maturity.
const PRODUCTS: { kind: Kind; summary: string; cells: Record<Row, string> }[] = [
  {
    kind: "flexible",
    summary: "A managed pool of treasury bills and other short-dated debt.",
    cells: {
      holds: "Shares in the pool, priced at its net asset value (NAV).",
      earns: "The share price moves with the value of what the pool holds and the interest it collects.",
      out: "After a minimum holding period. Requests are paid in order as the pool has cash.",
      suits: "Money you may need back at short notice.",
    },
  },
  {
    kind: "fixed",
    summary: "A deposit at a fixed rate for a term you choose.",
    cells: {
      holds: "A position with its own rate, term and maturity date.",
      earns: "A rate fixed on the day you deposit, paid upfront or at maturity.",
      out: "At maturity, or earlier for a penalty you see before you confirm.",
      suits: "Money you can set aside for a known period.",
    },
  },
  {
    kind: "term",
    summary: "One named financing, such as an invoice or a note, held to maturity.",
    cells: {
      holds: "A share of a single deal, with its issuer and documents disclosed.",
      earns: "The asset is bought below face value and repaid in full, with coupons on some deals.",
      out: "During funding, or at maturity. If the deal misses its minimum, it is cancelled and deposits come back.",
      suits: "Money you can commit to one deal until it matures.",
    },
  },
];

function Head({ kind, summary }: { kind: Kind; summary: string }) {
  return (
    <div className="relative">
      <span aria-hidden className={`absolute -top-px left-0 h-[2px] w-8 ${KIND[kind].bar}`} />
      <div className="pt-6">
        <KindChip kind={kind} />
        <p className="mt-4 text-pretty text-[15px] font-medium leading-snug tracking-title text-foreground">
          {summary}
        </p>
      </div>
    </div>
  );
}

export function ProductsSection() {
  return (
    <section id="products" className="border-t border-border py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Products" title="Choose by when you need the money back.">
          The three products differ most in how long your money is committed and how
          you get it out. Each pool&apos;s page shows its exact terms.
        </SectionHeading>

        {/* Wide screens: one ledger, products as columns, so a row compares like with like. */}
        <div
          role="table"
          aria-label="The three products compared"
          className="mt-14 hidden border-b border-border lg:grid lg:grid-cols-[168px_repeat(3,minmax(0,1fr))]"
        >
          <div role="row" className="contents">
            <div role="columnheader" className="border-t border-border" />
            {PRODUCTS.map((p) => (
              <div key={p.kind} role="columnheader" className="border-l border-t border-border px-7 pb-7">
                <Head kind={p.kind} summary={p.summary} />
              </div>
            ))}
          </div>

          {ROWS.map((row) => (
            <div key={row.key} role="row" className="contents">
              <div
                role="rowheader"
                className="border-t border-border-subtle py-5 pr-6 text-[12.5px] text-muted-foreground"
              >
                {row.label}
              </div>
              {PRODUCTS.map((p) => (
                <div
                  key={p.kind}
                  role="cell"
                  className="border-l border-t border-border-subtle border-l-border px-7 py-5 text-pretty text-[14px] leading-[1.6] text-foreground"
                >
                  {p.cells[row.key]}
                </div>
              ))}
            </div>
          ))}

          <div role="row" className="contents">
            <div role="cell" />
            {PRODUCTS.map((p) => (
              <div
                key={p.kind}
                role="cell"
                className="border-l border-t border-border-subtle border-l-border px-7 py-5"
              >
                <Link
                  href={APP_URL}
                  className="focus-ring group inline-flex items-center gap-1.5 rounded text-[13px] font-medium text-brand-ink"
                >
                  See {KIND[p.kind].label.toLowerCase()} pools
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Narrow screens: each product on its own, same rows. */}
        <div className="mt-12 space-y-12 lg:hidden">
          {PRODUCTS.map((p) => (
            <article key={p.kind} className="border-t border-border">
              <Head kind={p.kind} summary={p.summary} />
              <dl className="mt-5">
                {ROWS.map((row) => (
                  <div key={row.key} className="border-t border-border-subtle py-4">
                    <dt className="text-[12.5px] text-muted-foreground">{row.label}</dt>
                    <dd className="mt-1.5 text-[15px] leading-[1.6] text-foreground">
                      {p.cells[row.key]}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-border-subtle pt-4">
                <Link
                  href={APP_URL}
                  className="focus-ring inline-flex items-center gap-1.5 rounded text-[14px] font-medium text-brand-ink"
                >
                  See {KIND[p.kind].label.toLowerCase()} pools
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[12px] leading-relaxed text-subtle-foreground">
          Rates, fees, minimums and holding periods are set per pool. Returns can vary and
          you can lose money.
        </p>
      </Container>
    </section>
  );
}
