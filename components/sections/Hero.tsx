"use client";

import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { FadeIn, ScaleIn } from "@/components/animations";
import { ParticleBackground, SpotlightEffect } from "@/components/effects";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative overflow-hidden py-24 lg:py-40">
      {/* Background Effects */}
      <div className="absolute inset-0 tech-gradient" />
      <div className="absolute inset-0 circuit-bg opacity-30" />
      <ParticleBackground />
      <SpotlightEffect />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10 space-y-8">
            <FadeIn delay={0}>
              <Badge animated>{t("badge")}</Badge>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
                {t("titlePart1")}{" "}
                <span className="text-primary italic">{t("titleHighlight")}</span>{" "}
                {t("titlePart2")}
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-xl font-light leading-relaxed">
                {t("description")}
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg">
                    {t("cta")}
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </Button>
                </Link>
                <Link href="/portfolio">
                  <Button variant="secondary" size="lg">
                    {t("viewPortfolio")}
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
          <ScaleIn delay={0.2} className="relative hidden lg:block">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-60"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC5ZME5Iwp57nRYyAVLGmKzlvu6wy5CcWJd_gvBhGZeZcw7CMQK4634WUdDlwfgtn8zy3Q1i7V5RXOXThqx4WLA7BxzjqdJunmMbh_uLo4FQZtB-JFjU9b5_jtXu830CtD56HjynuB1viEVbh0u3_pAdWj_F-DlSErMqSjVfyw_5b_bJQOYZAIWHcPQ3L_wZ0Qlhw0_9JkboPAAD6cJ2y2kCvnwl3gOU3T2oJJ-6qSjLhI8WS5T-bbdTHOX-9ycgi1BHNyE0sG_j4SG')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark via-transparent to-transparent" />
              <FadeIn delay={0.5} direction="none">
                <div className="absolute bottom-8 left-8 right-8 p-6 rounded-xl border border-primary/20 bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="h-1 w-12 bg-primary shadow-[0_0_10px_rgba(25,229,230,0.5)]" />
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">
                      {t("liveOps")}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase">{t("uptime")}</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">99.99%</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase">{t("speed")}</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">&lt;100ms</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase">{t("security")}</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {t("encrypted")}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </ScaleIn>
        </div>
      </div>
    </section>
  );
}
