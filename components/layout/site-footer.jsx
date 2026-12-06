"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { useLanguage } from "@/components/i18n/language-provider";

const NAV_LINKS = [
  { href: "#how-it-works", label: "nav.howItWorks" },
  { href: "#why-huurbaken", label: "nav.why" },
  { href: "#faq", label: "nav.faq" },
  { href: "#contact", label: "nav.contact" },
];

const LEGAL_LINKS = [
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
  { href: "#", label: "Cookies" },
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "#", icon: "fa-brands fa-linkedin-in" },
  { label: "Instagram", href: "#", icon: "fa-brands fa-instagram" },
  { label: "Facebook", href: "#", icon: "fa-brands fa-facebook-f" },
];

// Footer links are translated at render time to support instant language switching.

function FooterColumn({ heading, links }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-ink">{heading}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <a
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-teal"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();
  const [year, setYear] = useState(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-line bg-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {t("footer.tagline")}
          </p>
          <div className="flex gap-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-teal transition-colors hover:bg-mist"
              >
                <i className={social.icon} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <FooterColumn
          heading={t("footer.navHeading")}
          links={NAV_LINKS.map((link) => ({ href: link.href, label: t(link.label) }))}
        />

        <FooterColumn
          heading={t("footer.legalHeading")}
          links={LEGAL_LINKS.map((link) => ({ href: link.href, label: t(link.label) }))}
        />

        <div>
          <h3 className="text-sm font-semibold text-ink">{t("footer.contactHeading")}</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex gap-3">
              <i className="fa-solid fa-envelope mt-1 text-teal" aria-hidden="true" />
              <a href={`mailto:${t("footer.contact.email")}`} className="hover:text-teal">
                {t("footer.contact.email")}
              </a>
            </li>
            <li className="flex gap-3">
              <i className="fa-solid fa-phone mt-1 text-teal" aria-hidden="true" />
              <a
                href={`tel:${t("footer.contact.phone").replace(/\s/g, "")}`}
                className="hover:text-teal"
              >
                {t("footer.contact.phone")}
              </a>
            </li>
            <li className="flex gap-3">
              <i className="fa-solid fa-location-dot mt-1 text-teal" aria-hidden="true" />
              <span>{t("footer.contact.address")}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted sm:px-6">
          <p suppressHydrationWarning>
            © {year ?? ""} {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}