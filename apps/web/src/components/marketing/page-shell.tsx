import Link from "next/link";
import Header from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/footer";
import { Container } from "@/components/marketing/kit";

type Action = {
  label: string;
  href: string;
  tone?: "primary" | "secondary";
};

type MarketingPageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  meta?: string;
  actions?: Action[];
  children: React.ReactNode;
};

type MarketingSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

type MarketingCardProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

type MarketingBulletListProps = {
  items: string[];
};

/** The frame for the site's secondary pages, built from the homepage's parts. */
export function MarketingPageShell({
  eyebrow,
  title,
  description,
  meta,
  actions = [],
  children,
}: MarketingPageShellProps) {
  return (
    <div className="min-h-screen w-full">
      <Header />
      <section className="pb-16 pt-32 sm:pb-20 sm:pt-40">
        <Container>
          <div className="max-w-[760px]">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 text-balance text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-[52px]">
              {title}
            </h1>
            <p className="mt-6 max-w-[620px] text-pretty text-[17px] leading-[1.6] text-muted-foreground">
              {description}
            </p>
            {meta ? <p className="mt-4 text-[13px] text-subtle-foreground">{meta}</p> : null}
            {actions.length > 0 ? (
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {actions.map((action, i) => (
                  <Link
                    key={`${action.label}-${action.href}`}
                    href={action.href}
                    // One primary action per page; the rest are secondary.
                    className={
                      i === 0 && action.tone !== "secondary"
                        ? "btn-primary h-11 px-5"
                        : "btn-secondary h-11 px-5"
                    }
                  >
                    {action.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {children}

      <Footer />
    </div>
  );
}

export function MarketingSection({ eyebrow, title, description, children }: MarketingSectionProps) {
  return (
    <section className="border-t border-border py-16 sm:py-24">
      <Container>
        <div className="max-w-[680px]">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 className="mt-4 text-balance text-[28px] font-semibold leading-[1.12] tracking-display text-foreground sm:text-[34px]">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-pretty text-[16px] leading-[1.65] text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}

export function MarketingCard({ title, description, children }: MarketingCardProps) {
  return (
    <div className="panel p-6">
      <h3 className="text-[16px] font-medium tracking-title text-foreground">{title}</h3>
      {description ? (
        <p className="mt-2 text-pretty text-[14px] leading-[1.6] text-muted-foreground">
          {description}
        </p>
      ) : null}
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}

export function MarketingBulletList({ items }: MarketingBulletListProps) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item}
          className="border-t border-border-subtle py-3 text-[14px] leading-[1.6] text-foreground first:border-t-0 first:pt-0"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
