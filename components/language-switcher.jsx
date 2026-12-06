"use client";

import { useLanguage } from "@/components/i18n/language-provider";
import { LOCALES } from "@/lib/translations";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("a11y.language")}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-line bg-white p-1 text-xs font-semibold",
        className
      )}
    >
      {LOCALES.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={cn(
              "cursor-pointer rounded-full px-3 py-1.5 tracking-wide transition-colors",
              active ? "bg-teal text-white" : "text-muted hover:text-teal"
            )}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}