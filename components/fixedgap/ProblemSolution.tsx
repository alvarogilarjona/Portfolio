"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "../Reveal";

export default function ProblemSolution() {
  const { t } = useLanguage();
  const s = t.fixedgapPage.sections;

  return (
    <section className="border-b border-border">
      <div className="max-w-4xl mx-auto px-6 py-20 grid sm:grid-cols-2 gap-10">
        <Reveal>
          <span className="section-label">{s.problem.label}</span>
          <h2 className="font-display font-semibold text-2xl mt-3">
            {s.problem.title}
          </h2>
          <p className="text-muted mt-4 leading-relaxed text-[15px]">
            {s.problem.body}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <span className="section-label text-coral">{s.solution.label}</span>
          <h2 className="font-display font-semibold text-2xl mt-3">
            {s.solution.title}
          </h2>
          <p className="text-muted mt-4 leading-relaxed text-[15px]">
            {s.solution.body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
