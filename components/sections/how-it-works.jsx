"use client";

import { useLanguage } from "@/components/i18n/language-provider";
import { SectionHeading } from "@/components/sections/section-heading";

const ICONS = ["fa-file-signature", "fa-phone-volume", "fa-handshake"];

export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t("how.eyebrow")}
          title={t("how.title")}
          subtitle={t("how.subtitle")}
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {t("how.steps").map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-line bg-white p-7 shadow-sm transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal text-white">
                  <i className={`fa-solid ${ICONS[i]}`} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-terracotta-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}