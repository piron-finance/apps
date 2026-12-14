import Image from "next/image";
import Link from "next/link";
import { Linkedin } from "lucide-react";
import { APP_URL, DOCS_URL, SOCIAL_LINKS } from "@/components/marketing/links";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const socialIcons = { x: XIcon, linkedin: Linkedin };

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Open the app", href: APP_URL },
      { label: "Products", href: "/#products" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Docs", href: DOCS_URL, external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Institutions", href: "/institutions" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Risk disclosure", href: "/risk-disclosure" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer data-header-theme="light" className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
          <div className="max-w-xs">
            <Link href="/" className="focus-ring inline-flex items-center gap-2 rounded">
              <Image src="/pironMark.png" alt="" width={22} height={22} />
              <span className="text-[15px] font-semibold tracking-title text-foreground">
                Piron
              </span>
            </Link>
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              Fixed income, onchain, with every term up front.
            </p>
            {SOCIAL_LINKS.length > 0 ? (
              <div className="mt-5 flex items-center gap-3">
                {SOCIAL_LINKS.map((link) => {
                  const Icon = socialIcons[link.icon];
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={link.label}
                      className="focus-ring rounded text-subtle-foreground transition-colors hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="eyebrow">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="focus-ring rounded text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border-subtle pt-6 text-[12px] text-subtle-foreground sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Piron Finance</p>
          <p>Piron is not a bank. Capital is at risk and returns can vary.</p>
        </div>
      </div>
    </footer>
  );
}
