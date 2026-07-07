"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "../Reveal";

export default function Timeline() {
  const { t } = useLanguage();
  const tl = t.fixedgapPage.sections.timeline;

  return (
    <section className="border-b border-border">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <Reveal>
          <span className="section-label">{tl.label}</span>
          <h2 className="font-display font-semibold text-3xl mt-3">{tl.title}</h2>
        </Reveal>

        <div className="relative mt-14 pl-8">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
          <div className="flex flex-col gap-12">
            {tl.items.map((item, i) => (
              <Reveal key={item.phase} delay={i * 0.08} className="relative">
                <span className="absolute -left-8 top-1 w-3.5 h-3.5 rounded-full bg-background border-2 border-accent" />
                <span className="font-mono text-xs uppercase tracking-wider text-accent-soft">
                  {item.phase}
                </span>
                <h3 className="font-display font-semibold text-xl mt-2">
                  {item.title}
                </h3>
                <p className="text-muted mt-2 max-w-xl leading-relaxed text-[15px]">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
