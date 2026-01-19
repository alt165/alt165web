import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import { CTA } from "@/components/sections/CTA";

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

function PortfolioContent() {
  const t = useTranslations("portfolio");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 lg:py-32 tech-gradient">
        <div className="absolute inset-0 circuit-bg opacity-30" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <Badge animated className="mb-8">
              Portfolio
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight mb-6">
              {t("title")}
            </h1>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.key}
                className="group relative overflow-hidden rounded-xl bg-slate-800 aspect-[4/3]"
              >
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
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <PortfolioContent />;
}
