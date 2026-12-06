"use client";

import { useLanguage } from "@/components/i18n/language-provider";
import { SectionHeading } from "@/components/sections/section-heading";

export function Faq() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t("faq.eyebrow")}
          title={t("faq.title")}
          subtitle={t("faq.subtitle")}
        />

        <div className="mt-12 space-y-3">
          {t("faq.items").map((item) => (
            <details
              key={item.q}
              name="faq"
              className="group rounded-2xl border border-line bg-white px-6 open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-teal transition-transform duration-300 group-open:rotate-180">
                  <i className="fa-solid fa-chevron-down text-xs" aria-hidden="true" />
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}