import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL, DOCS_URL } from "@/components/marketing/links";
import { Container } from "@/components/marketing/kit";

export function CTASection() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[560px]">
          <h2 className="text-balance text-[30px] font-semibold leading-[1.1] tracking-display text-foreground sm:text-[38px]">
            Try it with test tokens.
          </h2>
          <p className="mt-4 text-pretty text-[16px] leading-[1.65] text-muted-foreground">
            Claim free test tokens in the app, make a deposit and follow it through. Nothing
            on testnet uses real money.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={APP_URL} className="btn-primary group h-11 px-5">
            Open the app
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link href={DOCS_URL} target="_blank" rel="noreferrer" className="btn-secondary h-11 px-5">
            Read the docs
          </Link>
        </div>
      </Container>
    </section>
  );
}
