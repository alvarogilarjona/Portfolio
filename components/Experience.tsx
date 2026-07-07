"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "./Reveal";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <Reveal>
          <span className="section-label">{t.experience.label}</span>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mt-4">
            {t.experience.title}
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col">
          {t.experience.items.map((item, i) => (
            <Reveal key={item.org} delay={i * 0.08}>
              <div className="grid sm:grid-cols-[160px_1fr] gap-4 sm:gap-8 py-8 border-t border-border first:border-t-0 sm:first:border-t sm:first:pt-0">
                <span className="font-mono text-xs text-muted uppercase tracking-wider pt-1">
                  {item.period}
                </span>
                <div>
                  <h3 className="font-display font-semibold text-xl">
                    {item.role}{" "}
                    <span className="text-accent-soft font-normal">
                      · {item.org}
                    </span>
                  </h3>
                  <p className="text-muted mt-3 leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] uppercase tracking-wider text-muted border border-border rounded-full px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
