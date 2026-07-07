"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "./Reveal";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <Reveal>
          <span className="section-label">{t.about.label}</span>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mt-4 max-w-xl">
            {t.about.title}
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-12 mt-12">
          <Reveal delay={0.1} className="lg:col-span-5 flex justify-center mb-8">
            <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-accent/20">
              <Image
                src="/profile.jpeg"
                alt="Álvaro Gil Arjona"
                fill
                className="object-cover"
                priority
              />
            </div>
          </Reveal>
          <div className="lg:col-span-3 space-y-5">
            {t.about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="text-muted leading-relaxed text-[15px] sm:text-base">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            {t.about.cards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <div className="border border-border rounded-2xl p-6 bg-surface hover:border-accent-soft/50 transition-colors">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent-soft">
                    {card.meta}
                  </span>
                  <h3 className="font-display font-semibold text-lg mt-2">
                    {card.title}
                  </h3>
                  <p className="text-muted text-sm mt-1">{card.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
