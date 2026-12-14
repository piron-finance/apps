import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/marketing/kit";

const RISKS = [
  {
    title: "Credit",
    body: "A borrower or issuer can pay late, pay less, or not pay. A term deal puts all of this on one asset.",
  },
  {
    title: "Liquidity",
    body: "You cannot always leave on demand. Holding periods, lock-ups and withdrawal queues decide when money comes back.",
  },
  {
    title: "Smart contracts",
    body: "Contracts can contain bugs, and a bug can lose funds. Reviews make that less likely, not impossible.",
  },
  {
    title: "Operations",
    body: "The SPV, its custodians and the people running a pool can make mistakes or fail.",
  },
];

export function RisksSection() {
  return (
    <section id="risks" className="border-t border-border py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Risks" title="What can go wrong.">
            Every product carries these risks in different amounts. Read them before you
            deposit, along with the pool&apos;s own terms.
          </SectionHeading>
          <Link
            href="/risk-disclosure"
            className="focus-ring group mt-7 inline-flex items-center gap-1.5 rounded text-[14px] font-medium text-brand-ink"
          >
            Read the full risk disclosure
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <dl className="grid border-t border-border sm:grid-cols-2">
          {RISKS.map((risk, i) => (
            <div
              key={risk.title}
              className={`border-b border-border py-7 ${
                i % 2 === 1 ? "sm:border-l sm:pl-7" : "sm:pr-7"
              }`}
            >
              <dt className="text-[16px] font-medium tracking-title text-foreground">
                {risk.title}
              </dt>
              <dd className="mt-2 text-pretty text-[14px] leading-[1.6] text-muted-foreground">
                {risk.body}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
