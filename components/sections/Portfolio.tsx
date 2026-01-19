"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/animations";

const projects = [
  {
    key: "lumina",
    tech: "Next.js",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDLzNjn3aEFLDp9H4tn2qvSC9J2YwAXp7IicKkJaw1rKJ7o7DyLHvsiG0cxQrGb3WF1nBXQgXQpju03xEYK8WELKBQbmQdUb0lHzX9_TaD9yuENxfpB_d6vOJVqc9MBktp2D30OYxTXMwNh_NFrat20n5sOr9wAWK3QcaWe61EHB7iP5m88KPmDrVRFsOsh5KWy3WC3T0sQ3CcWh4yWZawQrCMuL4V7rURhCo0o8MrwHOni1RXpO-odmd-B31gIXX31UPUw52y4UqQ3",
  },
  {
    key: "kinetix",
    tech: "React Native",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCn_QLDvzK3yp8qJYOiw0-JIan_Vmqu6n6eCS3EVLRSBBNw89tur1zE472gIDyiLkSeUAB0Dkg41UC4GRvM8sz9NR6b7vJTud9LHTLbx_LMgHRH0txPup1CLgb7qnJjBucojwb2uLSsTitHopz-ggJJ1Zt-UCzvqSyMfzWHKu3c1NfIfwHtxXBdkxVWNvdouFESBzCd7bQr1bGGwq2WPQq-0DG8bdvUh5P3-ElLKpeqNbdVwf2T_zw6coY0g2-ek0ovaaQqA9qHTIL5",
  },
  {
    key: "cloudObserver",
    tech: "AWS",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcJcTJok1vwPjYc8ueWekVx-g9JowJyvpbi4VmXeEZ7i3bU4mOnFEbailvgFOY7GRO3vdVop9E-tzdhEMGWhe_3iQJStf1T2V2iewtFx_xhMK75m8P1VRCuDPHsyy6DfElOaIrgi3B8ROgE5ofokEIdpjFkzFx4Qa4d68ljzZGAjXeNghZddK7vLtPLzT-1q3XW1GBsbKNOL_Viu3C0JS3lE9PUiiwh5y3zhzEjMZt6IftHkjTGQI6qLV9enlIRuXpPUoTohY2Jfae",
  },
];

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn>
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold tracking-tight">{t("title")}</h2>
            <Link
              href="/portfolio"
              className="text-primary font-bold text-sm flex items-center gap-2 group"
            >
              {t("viewAll")}
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>
        </FadeIn>
        <StaggerChildren staggerDelay={0.15} className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <StaggerItem key={project.key}>
              <div className="group relative overflow-hidden rounded-xl bg-slate-800 aspect-[16/10]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0) 50%), url('${project.image}')`,
                  }}
                />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider">
                      {t(`projects.${project.key}.category`)}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
                      {project.tech}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-white">
                    {t(`projects.${project.key}.title`)}
                  </h4>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
