"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ScaleIn, FadeIn } from "@/components/animations";

export function CTA() {
  const t = useTranslations("cta");

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <ScaleIn>
          <div className="relative p-12 lg:p-20 rounded-3xl bg-primary overflow-hidden shadow-[0_0_50px_rgba(25,229,230,0.2)]">
            <div className="absolute inset-0 circuit-bg opacity-10" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
              <FadeIn direction="left" delay={0.2}>
                <div className="max-w-xl">
                  <h2 className="text-4xl md:text-5xl font-black text-black leading-tight mb-6">
                    {t("title")}
                  </h2>
                  <p className="text-black/90 text-lg font-medium">{t("description")}</p>
                </div>
              </FadeIn>
              <FadeIn direction="right" delay={0.3}>
                <Link href="/contact">
                  <button className="bg-background-dark text-white h-16 px-10 rounded-xl text-lg font-bold hover:scale-105 transition-all shadow-2xl border border-white/10">
                    {t("button")}
                  </button>
                </Link>
              </FadeIn>
            </div>
          </div>
        </ScaleIn>
      </div>
    </section>
  );
}
