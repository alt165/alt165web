"use client";

import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/animations";

const services = [
  { key: "webDev", icon: "code" },
  { key: "cloud", icon: "cloud" },
  { key: "uiux", icon: "layers" },
  { key: "devops", icon: "settings_input_component" },
] as const;

export function Services() {
  const t = useTranslations("services");

  return (
    <section className="py-24 border-y border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <FadeIn direction="left">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">
                {t("sectionLabel")}
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold leading-tight">{t("title")}</h3>
            </div>
          </FadeIn>
          <FadeIn direction="right">
            <p className="text-slate-500 dark:text-slate-400 max-w-sm">{t("subtitle")}</p>
          </FadeIn>
        </div>
        <StaggerChildren staggerDelay={0.1} className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <StaggerItem key={service.key}>
              <Card hover className="group h-full">
                <div className="size-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-black transition-all">
                  <span className="material-symbols-outlined">{service.icon}</span>
                </div>
                <h4 className="text-lg font-bold mb-2">{t(`${service.key}.title`)}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t(`${service.key}.description`)}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
