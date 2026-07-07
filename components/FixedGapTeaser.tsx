"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "./Reveal";
import LandmarkNetwork from "./LandmarkNetwork";

export default function FixedGapTeaser() {
  const { t } = useLanguage();

  return (
    <section id="fixedgap" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <Reveal>
          <span className="section-label">{t.fixedgapTeaser.label}</span>
        </Reveal>

        <Reveal delay={0.05}>
          <Link href="/fixedgap" className="group block mt-4">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12 hover:border-accent-soft/50 transition-colors">
              <LandmarkNetwork
                className="absolute inset-0 w-full h-full opacity-30"
                density={24}
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-6 flex-wrap">
                  <h3 className="font-display font-semibold text-3xl sm:text-4xl">
                    {t.fixedgapTeaser.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-soft border border-accent/30 rounded-full px-3 py-1.5 group-hover:bg-accent/10 transition-colors whitespace-nowrap">
                    {t.fixedgapTeaser.cta}
                    <ArrowUpRight size={14} />
                  </span>
                </div>

                <p className="text-accent-soft font-medium mt-3 max-w-2xl">
                  {t.fixedgapTeaser.tagline}
                </p>
                <p className="text-muted mt-4 max-w-2xl leading-relaxed">
                  {t.fixedgapTeaser.description}
                </p>

                <div className="grid grid-cols-3 gap-6 mt-10 max-w-md">
                  {t.fixedgapTeaser.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="font-display font-semibold text-2xl sm:text-3xl text-foreground">
                        {stat.value}
                      </div>
                      <div className="text-muted text-xs mt-1 leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
