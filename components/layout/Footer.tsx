import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/Logo";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="bg-background-dark border-t border-white/5 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Logo className="size-6" />
              <h2 className="text-xl font-bold tracking-tighter uppercase text-white">Alt165</h2>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs mb-8">
              {t("tagline")}
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-slate-500 hover:text-primary transition-colors"
                aria-label="Share"
              >
                <span className="material-symbols-outlined">share</span>
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-primary transition-colors"
                aria-label="Code"
              >
                <span className="material-symbols-outlined">code</span>
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-primary transition-colors"
                aria-label="Website"
              >
                <span className="material-symbols-outlined">public</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h6 className="font-bold text-sm uppercase tracking-widest mb-6 text-slate-300">
              {t("navigation")}
            </h6>
            <ul className="space-y-4 text-sm text-slate-500">
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  {nav("services")}
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-primary transition-colors">
                  {nav("portfolio")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  {nav("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h6 className="font-bold text-sm uppercase tracking-widest mb-6 text-slate-300">
              {t("solutions")}
            </h6>
            <ul className="space-y-4 text-sm text-slate-500">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  {t("cloudMigrations")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  {t("apiDesign")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  {t("aiIntegration")}
                </a>
              </li>
            </ul>
          </div>

          {/* System Status */}
          <div className="col-span-2">
            <h6 className="font-bold text-sm uppercase tracking-widest mb-6 text-slate-300">
              {t("systemStatus")}
            </h6>
            <div className="p-4 rounded-lg bg-white/5 border border-white/5">
              <div className="flex items-center gap-3 text-xs text-primary mb-2">
                <span className="size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(25,229,230,0.6)]" />
                {t("allOperational")}
              </div>
              <p className="text-[10px] text-slate-500 font-mono">
                Build v4.2.0-stable | Updated 12m ago
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
          <p>{t("copyright")}</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">
              {t("privacy")}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {t("terms")}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {t("cookies")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
