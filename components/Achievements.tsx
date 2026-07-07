"use client";

import { Trophy } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "./Reveal";

export default function Achievements() {
  const { t } = useLanguage();

  return (
    <section id="achievements" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <Reveal>
          <span className="section-label">{t.achievements.label}</span>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mt-4">
            {t.achievements.title}
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {t.achievements.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="h-full border border-border rounded-2xl p-7 bg-surface hover:border-coral/40 transition-colors">
                <Trophy size={20} className="text-coral" />
                <h3 className="font-display font-semibold text-lg mt-4">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-muted mt-1">{item.org}</p>
                <p className="text-accent-soft font-medium text-sm mt-4">
                  {item.result}
                </p>
                <p className="text-muted text-sm mt-3 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
