"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "../Reveal";

export default function ProductFlow() {
  const { t } = useLanguage();
  const h = t.fixedgapPage.sections.how;

  return (
    <section className="border-b border-border">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <Reveal>
          <span className="section-label">{h.label}</span>
          <h2 className="font-display font-semibold text-3xl mt-3">{h.title}</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6 mt-10">
          <Reveal delay={0.05}>
            <div className="border border-border rounded-2xl p-7 bg-surface h-full">
              <h3 className="font-display font-semibold text-lg">{h.patient.title}</h3>
              <ol className="mt-4 space-y-3">
                {h.patient.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-muted leading-relaxed">
                    <span className="font-mono text-accent-soft shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border border-border rounded-2xl p-7 bg-surface h-full">
              <h3 className="font-display font-semibold text-lg">{h.clinician.title}</h3>
              <ol className="mt-4 space-y-3">
                {h.clinician.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-muted leading-relaxed">
                    <span className="font-mono text-coral shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-6 border border-border rounded-2xl bg-surface-2 p-7">
            <h3 className="font-mono text-xs uppercase tracking-wider text-accent-soft">
              {h.tech.title}
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 mt-4">
              {h.tech.items.map((item) => (
                <li
                  key={item}
                  className="text-sm text-foreground/90 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent-soft/70"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
