import { Container, SectionHeading } from "@/components/marketing/kit";

const STEPS = [
  {
    title: "You deposit",
    body: "Your deposit goes into the pool's escrow contract, and your position is recorded against your wallet.",
  },
  {
    title: "The SPV invests",
    body: "The pool's special purpose vehicle draws the funds and buys the asset: treasury bills, an invoice, a note.",
  },
  {
    title: "The asset pays",
    body: "Interest, coupons and repayments go back into the escrow contract, and the pool's value is updated.",
  },
  {
    title: "You're paid out",
    body: "You withdraw, claim coupons or redeem at maturity, directly from the contract.",
  },
];

/**
 * Where the code's guarantees end and trust in people begins. Saying this plainly is the
 * point of the section: the contracts control the money only while it is onchain.
 */
const SPLIT = [
  {
    who: "The contracts",
    items: [
      "Hold deposits until they are invested",
      "Decide who can move money, when, and how much",
      "Record every deposit, draw, repayment and withdrawal",
      "Pay you out directly",
    ],
  },
  {
    who: "The SPV and the asset",
    items: [
      "Buy and hold the real-world asset",
      "Collect interest and repayments",
      "Return capital and income to the pool",
      "Carry the credit and operational risk",
    ],
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border bg-surface-sunken py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="How it works" title="Where the return comes from.">
          A pool is a set of contracts and an SPV that invests on its behalf. The
          contracts hold the money and enforce the rules. The SPV puts it to work in
          the real world and has to bring it back.
        </SectionHeading>

        <ol className="mt-14 grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className={`border-b border-border py-7 sm:px-6 lg:border-b-0 lg:py-8 ${
                i % 2 === 1 ? "sm:border-l" : ""
              } ${i > 0 ? "lg:border-l" : ""} ${i === 0 ? "sm:pl-0" : ""} ${
                i === 2 ? "sm:pl-0 lg:pl-6" : ""
              }`}
            >
              <span
                data-numeric
                className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-border-strong bg-surface text-[11px] text-muted-foreground"
              >
                {i + 1}
              </span>
              <h3 className="mt-5 text-[16px] font-medium tracking-title text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-pretty text-[14px] leading-[1.6] text-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
          {SPLIT.map((side) => (
            <div key={side.who} className="bg-surface p-6 sm:p-7">
              <p className="eyebrow">{side.who}</p>
              <ul className="mt-5">
                {side.items.map((item) => (
                  <li
                    key={item}
                    className="border-t border-border-subtle py-3 text-[14px] text-foreground first:border-t-0 first:pt-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-[640px] text-pretty text-[13px] leading-[1.6] text-muted-foreground">
          The contracts cannot make a borrower pay. Once money leaves the pool to buy an
          asset, you rely on the SPV and on the asset itself.
        </p>
      </Container>
    </section>
  );
}
