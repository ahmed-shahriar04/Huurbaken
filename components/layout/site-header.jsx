"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/i18n/language-provider";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#how-it-works", label: "nav.howItWorks" },
  { href: "#why-huurbaken", label: "nav.why" },
  { href: "#faq", label: "nav.faq" },
  { href: "#contact", label: "nav.contact" },
];

export function SiteHeader() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-sand/90">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-teal focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {t("a11y.skipToContent")}
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="Huurbaken home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label={t("a11y.mainNav")} className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-teal"
            >
              {t(link.label)}
            </a>
          ))}
        </nav>

        <div className="relative z-50 flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />

          <a
            href="#contact"
            className={cn(buttonVariants({ size: "sm" }), "hidden lg:inline-flex")}
          >
            {t("nav.cta")}
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t("a11y.closeMenu") : t("a11y.openMenu")}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-teal lg:hidden"
          >
            <i
              className={cn("fa-solid", menuOpen ? "fa-xmark" : "fa-bars")}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label={t("a11y.mainNav")}
          className="border-t border-line bg-white lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-3 py-3 text-sm font-medium text-ink transition-colors hover:bg-mist"
              >
                {t(link.label)}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className={cn(buttonVariants(), "mt-2 w-full")}
            >
              {t("nav.cta")}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}