"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LandmarkNetwork from "./LandmarkNetwork";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden border-b border-border">
      <LandmarkNetwork className="absolute inset-0 w-full h-full opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="section-label">{t.hero.eyebrow}</span>

          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight mt-5 max-w-3xl">
            {t.hero.title}
          </h1>

          <p className="text-muted text-base sm:text-lg mt-6 max-w-2xl leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 font-mono text-xs sm:text-sm text-accent-soft">
            {t.hero.badge}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#fixedgap"
              className="rounded-full bg-accent px-6 py-3 font-medium text-sm text-white hover:bg-accent-soft hover:text-background transition-colors"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#about"
              className="rounded-full border border-border px-6 py-3 font-medium text-sm text-foreground hover:border-accent-soft transition-colors"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>

          <p className="mt-12 font-mono text-xs text-muted flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-coral inline-block animate-pulse" />
            {t.hero.location}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
