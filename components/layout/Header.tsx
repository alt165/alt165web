"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSelector } from "@/components/LanguageSelector";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/services", label: t("services") },
    { href: "/portfolio", label: t("portfolio") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-black/5 dark:border-white/5 header-bg backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <Logo className="size-8" />
              <h2 className="text-xl font-bold tracking-tighter uppercase">Alt165</h2>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium hover:text-primary transition-colors",
                    pathname === item.href && "text-primary"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="h-4 w-[1px] bg-slate-200 dark:bg-white/10 mx-2" />
              <div className="flex items-center gap-4">
                <LanguageSelector />
                <ThemeToggle />
              </div>
              <Button size="sm">
                {t("getQuote")}
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden flex items-center gap-4"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="material-symbols-outlined text-slate-900 dark:text-white">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <nav className="fixed top-20 left-0 right-0 mobile-menu-bg border-b border-black/5 dark:border-white/5 p-6 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block text-lg font-medium hover:text-primary transition-colors py-2",
                  pathname === item.href && "text-primary"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 pt-4 border-t border-black/5 dark:border-white/5">
              <LanguageSelector />
              <ThemeToggle />
            </div>
            <Button className="w-full mt-4">
              {t("getQuote")}
            </Button>
          </nav>
        </div>
      )}
    </>
  );
}
