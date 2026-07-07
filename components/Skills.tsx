"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "./Reveal";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <Reveal>
          <span className="section-label">{t.skills.label}</span>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mt-4">
            {t.skills.title}
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {t.skills.groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.06}>
              <div className="h-full">
                <h3 className="font-mono text-xs uppercase tracking-wider text-accent-soft">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-foreground/90 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-coral/70"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
