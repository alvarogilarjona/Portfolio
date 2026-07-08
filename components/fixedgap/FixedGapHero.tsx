"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LandmarkNetwork from "../LandmarkNetwork";

export default function FixedGapHero() {
  const { t, locale } = useLanguage();
  const p = t.fixedgapPage;

  return (
    <section className="relative overflow-hidden border-b border-border">
      <LandmarkNetwork className="absolute inset-0 w-full h-full opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-28 pb-20">
        <Link
          href="/#fixedgap"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft size={13} />
          {p.back}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="section-label block mt-8">{p.eyebrow}</span>
          <h1 className="font-display font-semibold text-5xl sm:text-6xl mt-4">
            {p.title}
          </h1>
          <p className="text-muted text-lg mt-5 max-w-xl leading-relaxed">
            {p.tagline}
          </p>

          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 font-mono text-xs sm:text-sm text-accent-soft">
            {p.badge}
          </div>

          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <a
              href="https://fixedgap.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-sm text-white hover:bg-accent-soft hover:text-background transition-colors"
            >
              {locale === "es" ? "Visitar fixedgap.com" : "Visit fixedgap.com"}
              <ExternalLink size={14} />
            </a>
            <p className="text-sm text-coral font-medium">{p.role}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
