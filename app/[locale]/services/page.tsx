import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { CTA } from "@/components/sections/CTA";

const services = [
  { key: "webDev", icon: "code" },
  { key: "cloud", icon: "cloud" },
  { key: "uiux", icon: "layers" },
  { key: "devops", icon: "settings_input_component" },
] as const;

const techStack = [
  "React",
  "Next.js",
  "Vue",
  "TypeScript",
  "Node.js",
  "AWS",
  "Azure",
  "Docker",
  "Kubernetes",
  "PostgreSQL",
  "GraphQL",
  "Tailwind CSS",
];

function ServicesContent() {
  const t = useTranslations("services");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 lg:py-32 tech-gradient">
        <div className="absolute inset-0 circuit-bg opacity-30" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <Badge animated className="mb-8">
              {t("sectionLabel")}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight mb-6">
              {t("title")}
            </h1>
            <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              {t("subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-12 border-b border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full border border-black/10 dark:border-white/10 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.key} hover className="group p-10">
                <div className="size-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-black transition-all">
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{t(`${service.key}.title`)}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-lg">
                  {t(`${service.key}.description`)}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ServicesContent />;
}
