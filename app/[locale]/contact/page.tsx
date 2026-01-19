"use client";

import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

export default function ContactPage() {
  const t = useTranslations("contact");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const serviceOptions = [
    { value: "", label: t("form.servicePlaceholder") },
    { value: "webDev", label: t("form.serviceOptions.webDev") },
    { value: "cloud", label: t("form.serviceOptions.cloud") },
    { value: "uiux", label: t("form.serviceOptions.uiux") },
    { value: "devops", label: t("form.serviceOptions.devops") },
    { value: "consulting", label: t("form.serviceOptions.consulting") },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      service: formData.get("service"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-16 lg:py-24 tech-gradient">
        <div className="absolute inset-0 grid-pattern" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
          <Badge className="mb-4 font-mono">{t("badge")}</Badge>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-6">
            {t("titlePart1")} <span className="text-primary italic">{t("titleHighlight")}</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl font-light">
            {t("description")}
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Form */}
            <div className="lg:col-span-7 bg-white dark:bg-card-dark border border-black/5 dark:border-white/5 p-8 md:p-12 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-16 -mt-16" />
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    id="name"
                    name="name"
                    label={t("form.name")}
                    placeholder={t("form.namePlaceholder")}
                    required
                  />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    label={t("form.email")}
                    placeholder={t("form.emailPlaceholder")}
                    required
                  />
                </div>
                <Select
                  id="service"
                  name="service"
                  label={t("form.service")}
                  options={serviceOptions}
                  required
                />
                <Textarea
                  id="message"
                  name="message"
                  label={t("form.message")}
                  placeholder={t("form.messagePlaceholder")}
                  rows={5}
                  required
                />
                <Button type="submit" size="lg" className="w-full md:w-auto" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">refresh</span>
                      {t("form.sending")}
                    </>
                  ) : (
                    <>
                      {t("form.submit")}
                      <span className="material-symbols-outlined">send</span>
                    </>
                  )}
                </Button>
                {submitStatus === "success" && (
                  <p className="text-green-500 font-medium">{t("form.success")}</p>
                )}
                {submitStatus === "error" && (
                  <p className="text-red-500 font-medium">{t("form.error")}</p>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white dark:bg-card-dark border border-black/5 dark:border-white/5 p-8 rounded-xl">
                <h3 className="text-xl font-bold mb-6">Info</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary">location_on</span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                        {t("info.office")}
                      </p>
                      <p className="font-medium">{t("info.officeAddress")}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary">mail</span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                        {t("info.emailLabel")}
                      </p>
                      <p className="font-medium">{t("info.emailValue")}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary">phone</span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                        {t("info.phone")}
                      </p>
                      <p className="font-medium">{t("info.phoneValue")}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary">schedule</span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                        {t("info.hours")}
                      </p>
                      <p className="font-medium">{t("info.hoursValue")}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white dark:bg-card-dark border border-black/5 dark:border-white/5 rounded-xl overflow-hidden aspect-video flex items-center justify-center">
                <div className="text-center text-slate-400">
                  <span className="material-symbols-outlined text-5xl mb-2">map</span>
                  <p className="text-sm">Map Integration</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
