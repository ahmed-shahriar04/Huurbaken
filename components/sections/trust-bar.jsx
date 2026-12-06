"use client";

import { useLanguage } from "@/components/i18n/language-provider";

const ICONS = [
  "fa-house-circle-check",
  "fa-hand-holding-dollar",
  "fa-list-check",
  "fa-user-shield",
];

export function TrustBar() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-line bg-mist/40 py-10 sm:py-12">
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:gap-5 sm:px-6 lg:grid-cols-4">
        {t("trust.items").map((item, i) => (
          <li
            key={item.title}
            className="group flex items-start gap-4 rounded-2xl border border-line/80 bg-white p-5 transition-all duration-500 ease-in-out hover:-translate-y-1 hover:border-teal/40 hover:shadow-md"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-teal transition-colors group-hover:bg-teal group-hover:text-white">
              <i className={`fa-solid ${ICONS[i]} text-base`} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-semibold tracking-tight text-ink">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}