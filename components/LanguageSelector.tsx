"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

export function LanguageSelector() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("language");
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLocaleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale as "es" | "en" });
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
      >
        <span className="material-symbols-outlined text-[18px]">language</span>
        {locale.toUpperCase()}
        <span className="material-symbols-outlined text-[14px]">expand_more</span>
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-32 pt-2 z-50">
          <div className="bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/10 rounded-lg shadow-xl overflow-hidden">
            <button
              onClick={() => handleLocaleChange("en")}
              className={cn(
                "block w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors",
                locale === "en"
                  ? "text-primary bg-primary/5"
                  : "text-slate-600 dark:text-slate-400 hover:bg-black/5 dark:hover:bg-white/5"
              )}
            >
              {t("en")}
            </button>
            <button
              onClick={() => handleLocaleChange("es")}
              className={cn(
                "block w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors",
                locale === "es"
                  ? "text-primary bg-primary/5"
                  : "text-slate-600 dark:text-slate-400 hover:bg-black/5 dark:hover:bg-white/5"
              )}
            >
              {t("es")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
