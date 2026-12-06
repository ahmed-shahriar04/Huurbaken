"use client";

import { useLanguage } from "@/components/i18n/language-provider";
import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import heroVisual from "@/app/hero.svg";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[36rem] bg-linear-to-b from-mist via-sand/60 to-sand"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 md:pt-24 lg:grid-cols-2 lg:gap-16">
        {/* Copy */}
        <div data-aos="fade-right" data-aos-duration="1000" suppressHydrationWarning>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-teal">
            <i className="fa-solid fa-circle-check text-terracotta" aria-hidden="true" />
            {t("hero.badge")}
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl xl:text-6xl">
            {t("hero.title")}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {t("hero.subtitle")}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className={buttonVariants({ variant: "accent", size: "lg" })}>
              {t("hero.ctaPrimary")}
              <i className="fa-solid fa-arrow-right text-sm" aria-hidden="true" />
            </a>
            <a href="#how-it-works" className={buttonVariants({ variant: "outline", size: "lg" })}>
              {t("hero.ctaSecondary")}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {t("hero.points").map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm font-medium text-teal">
                <i className="fa-solid fa-check text-xs text-terracotta" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div data-aos="fade-left" data-aos-duration="1000" suppressHydrationWarning className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Image
            src={heroVisual}
            alt="Illustration of building a home"
            priority
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}