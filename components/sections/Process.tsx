"use client";

import { useTranslations } from "next-intl";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/animations";

const steps = [
  { key: "discovery", icon: "search" },
  { key: "architecture", icon: "architecture" },
  { key: "development", icon: "terminal" },
  { key: "deployment", icon: "rocket_launch" },
] as const;

export function Process() {
  const t = useTranslations("process");

  return (
    <section className="py-24 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">
            {t("sectionLabel")}
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6">{t("title")}</h3>
          <p className="text-slate-500 dark:text-slate-400">{t("subtitle")}</p>
        </FadeIn>
        <div className="relative">
          <FadeIn delay={0.2}>
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-black/5 dark:bg-white/5 z-0" />
          </FadeIn>
          <StaggerChildren staggerDelay={0.15} className="grid md:grid-cols-4 gap-12">
            {steps.map((step) => (
              <StaggerItem key={step.key}>
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="size-20 rounded-full bg-background-light dark:bg-background-dark border-4 border-black/5 dark:border-white/5 flex items-center justify-center mb-6 group hover:border-primary transition-all shadow-sm">
                    <span className="material-symbols-outlined text-3xl text-primary">
                      {step.icon}
                    </span>
                  </div>
                  <h5 className="text-lg font-bold mb-2">{t(`steps.${step.key}.title`)}</h5>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t(`steps.${step.key}.description`)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}
