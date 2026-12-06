"use client";

import { useLanguage } from "@/components/i18n/language-provider";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card } from "@/components/ui/card";

const ICONS = ["fa-shield-halved", "fa-scale-balanced", "fa-people-roof", "fa-user-tie"];

export function WhyHuurbaken() {
  const { t } = useLanguage();

  return (
    <section
      id="why-huurbaken"
      className="scroll-mt-24 border-t border-line bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t("why.eyebrow")}
          title={t("why.title")}
          subtitle={t("why.subtitle")}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {t("why.items").map((item, i) => (
            <Card key={item.title} className="flex gap-5 bg-sand p-7 shadow-none transition-all duration-500 ease-in-out hover:bg-mist/50 hover:shadow-lg">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-clay text-terracotta-deep">
                <i className={`fa-solid ${ICONS[i]} text-lg`} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}