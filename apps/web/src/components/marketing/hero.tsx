import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/components/marketing/links";
import { Container, KindChip } from "@/components/marketing/kit";

/**
 * The example sheet beside the headline. It is the claim in the headline, shown rather
 * than told: what a pool publishes before anyone deposits. No rate is quoted on purpose;
 * we make no return claims while on testnet.
 */
const SHEET: [string, string][] = [
  ["Term", "90 days"],
  ["Rate", "Fixed on the day you deposit"],
  ["Interest", "At maturity, or upfront"],
  ["Minimum", "100 USDC"],
  ["Leaving early", "Allowed, for a penalty shown before you confirm"],
  ["At maturity", "Withdraw, or roll into a new term"],
];

function TermSheet() {
  return (
    <figure className="panel relative overflow-hidden shadow-raise">
      <span aria-hidden className="absolute left-0 top-0 h-[2px] w-8 bg-info" />
      <div className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6">
        <KindChip kind="fixed" />
        <span className="eyebrow">Example terms</span>
      </div>

      <div className="px-5 pt-6 sm:px-6">
        <p className="text-[15px] font-medium tracking-title text-foreground">
          90-day fixed deposit
        </p>
        <p className="mt-1 text-[12.5px] text-muted-foreground">USDC</p>
      </div>

      {/* The term as a line: where the money is committed, start to end. */}
      <div className="px-5 pt-6 sm:px-6" aria-hidden>
        <div className="relative h-[5px]">
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border-strong" />
          <span className="absolute left-0 top-1/2 h-px w-[38%] -translate-y-1/2 bg-info" />
          <span className="absolute left-0 top-0 h-[5px] w-[5px] rounded-full bg-info" />
          <span className="absolute left-[38%] top-0 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-info ring-4 ring-info-soft" />
          <span className="absolute right-0 top-0 h-[5px] w-[5px] rounded-full bg-border-strong" />
        </div>
        <div
          data-numeric
          className="mt-2.5 flex justify-between text-[11px] text-subtle-foreground"
        >
          <span>Deposit</span>
          <span>Today · day 34</span>
          <span>Maturity · day 90</span>
        </div>
      </div>

      <dl className="mt-5 border-t border-border-subtle">
        {SHEET.map(([label, value]) => (
          <div
            key={label}
            className="grid grid-cols-[112px_1fr] gap-4 border-b border-border-subtle px-5 py-3 last:border-b-0 sm:grid-cols-[128px_1fr] sm:px-6"
          >
            <dt className="text-[12.5px] text-muted-foreground">{label}</dt>
            <dd data-numeric className="text-[13px] text-foreground">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <figcaption className="border-t border-border bg-surface-sunken px-5 py-3 text-[11.5px] leading-relaxed text-muted-foreground sm:px-6">
        Every pool publishes terms like these. Rates, minimums and penalties differ by pool.
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section className="pb-20 pt-28 sm:pb-28 sm:pt-36">
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div>
          <div className="flex animate-rise flex-wrap items-center gap-x-3 gap-y-2">
            <span className="rounded-sm border border-warning/30 px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-warning">
              Testnet
            </span>
            <span className="text-[13px] text-muted-foreground">
              Open with test tokens. Mainnet is not live yet.
            </span>
          </div>

          <h1
            className="mt-7 animate-rise text-[42px] font-semibold leading-[1.04] tracking-[-0.035em] text-foreground sm:text-[56px] lg:text-[48px] xl:text-[58px]"
            style={{ animationDelay: "60ms" }}
          >
            <span className="block">Fixed income, onchain.</span>
            <span className="block text-subtle-foreground">Every term up front.</span>
          </h1>

          <p
            className="mt-6 max-w-[540px] animate-rise text-pretty text-[17px] leading-[1.6] text-muted-foreground sm:text-[18px]"
            style={{ animationDelay: "120ms" }}
          >
            Tokenized treasuries, fixed-rate deposits and individual credit deals.
            See the rate, the lock-up, the fees and how you get out before you
            deposit. Every movement in and out of a pool is recorded onchain.
          </p>

          <div
            className="mt-9 flex animate-rise flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "180ms" }}
          >
            <Link href={APP_URL} className="btn-primary group h-11 px-5">
              Open the app
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="#how-it-works" className="btn-secondary h-11 px-5">
              How it works
            </Link>
          </div>
        </div>

        <div className="animate-rise" style={{ animationDelay: "240ms" }}>
          <TermSheet />
        </div>
      </Container>
    </section>
  );
}
