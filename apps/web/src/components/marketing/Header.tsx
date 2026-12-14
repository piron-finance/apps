"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { APP_URL, DOCS_URL } from "@/components/marketing/links";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { name: "Products", href: "/#products" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Risks", href: "/#risks" },
  { name: "Blog", href: "/blog" },
  { name: "Docs", href: DOCS_URL, external: true },
];

/**
 * The app's header, on the site.
 *
 * `transparent` is for the pages that open on a dark band (the blog). There the header
 * has no background until the page scrolls, and its text follows whichever band is under
 * it, read from the nearest `data-header-theme`.
 */
const Header = ({ transparent = false }: { transparent?: boolean }) => {
  const [scrolled, setScrolled] = useState(!transparent);
  const [overDark, setOverDark] = useState(transparent);

  const checkSection = useCallback(() => {
    const sections = Array.from(document.querySelectorAll("[data-header-theme]"));
    for (let i = sections.length - 1; i >= 0; i--) {
      if (sections[i].getBoundingClientRect().top <= 64) {
        setOverDark(sections[i].getAttribute("data-header-theme") === "dark");
        return;
      }
    }
  }, []);

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      checkSection();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    checkSection();
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent, checkSection]);

  const dark = transparent && overDark;

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b transition-colors duration-300 ${
        !scrolled
          ? "border-transparent bg-transparent"
          : dark
            ? "border-white/10 bg-[hsl(240_6%_5%/0.9)] backdrop-blur-md"
            : "border-border bg-background/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-8 px-5 sm:px-8">
        <Link href="/" className="focus-ring flex shrink-0 items-center gap-2 rounded">
          <Image
            src="/pironMark.png"
            alt=""
            width={22}
            height={22}
            priority
            className={dark ? "brightness-[1.9] saturate-[1.1]" : undefined}
          />
          <span
            className={`text-[15px] font-semibold tracking-title ${
              dark ? "text-white" : "text-foreground"
            }`}
          >
            Piron
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
              className={`focus-ring rounded text-[13.5px] transition-colors ${
                dark
                  ? "text-white/60 hover:text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href={APP_URL}
            className={`focus-ring hidden h-8 items-center rounded-md px-3.5 text-[13px] font-medium transition-colors sm:inline-flex ${
              dark
                ? "bg-white text-black hover:bg-white/85"
                : "bg-foreground text-background hover:bg-foreground/85"
            }`}
          >
            Open app
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className={`focus-ring flex h-8 w-8 items-center justify-center rounded-md border md:hidden ${
                  dark ? "border-white/20 text-white/70" : "border-border-strong text-foreground"
                }`}
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="border-border bg-background">
              <SheetHeader>
                <SheetTitle className="text-foreground">Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col px-4">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.name}>
                    <Link
                      href={item.href}
                      {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="border-b border-border-subtle py-3 text-[15px] text-foreground"
                    >
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto px-4 pb-6">
                <SheetClose asChild>
                  <Link href={APP_URL} className="btn-primary w-full">
                    Open app
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
