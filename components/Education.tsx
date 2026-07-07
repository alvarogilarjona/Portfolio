"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "./Reveal";

export default function Education() {
  const { t } = useLanguage();

  return (
    <section id="education" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <Reveal>
          <span className="section-label">{t.education.label}</span>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mt-4">
            {t.education.title}
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-6 mt-12">
          <Reveal>
            <div className="border border-border rounded-2xl p-7 bg-surface h-full">
              <h3 className="font-display font-semibold text-xl">
                {t.education.degree.title}
              </h3>
              <p className="text-accent-soft text-sm mt-1">{t.education.degree.org}</p>
              <p className="text-muted text-sm mt-4">{t.education.degree.detail}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="border border-border rounded-2xl p-7 bg-surface h-full">
              <h3 className="font-display font-semibold text-xl">
                {t.education.exchange.title}
              </h3>
              <p className="text-accent-soft text-sm mt-1">{t.education.exchange.org}</p>
              <p className="text-muted text-sm mt-4">{t.education.exchange.detail}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-6 border border-border rounded-2xl bg-surface divide-y divide-border">
            {t.education.certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-wrap items-center justify-between gap-2 px-7 py-4"
              >
                <span className="font-medium text-sm">{cert.title}</span>
                <span className="font-mono text-xs text-muted">{cert.org}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
