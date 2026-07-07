"use client";

import { Check, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "../Reveal";

export default function TeamAndPositioning() {
  const { t } = useLanguage();
  const s = t.fixedgapPage.sections;

  return (
    <>
      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <Reveal>
            <span className="section-label">{s.team.label}</span>
            <h2 className="font-display font-semibold text-3xl mt-3">
              {s.team.title}
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            {s.team.members.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.05}>
                <div className="border border-border rounded-2xl p-6 bg-surface h-full">
                  <h3 className="font-display font-semibold text-base">
                    {member.name}
                  </h3>
                  <p className="text-muted text-sm mt-1.5 leading-relaxed">
                    {member.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-20 grid sm:grid-cols-2 gap-10">
          <Reveal>
            <span className="section-label">{s.positioning.label}</span>
            <h2 className="font-display font-semibold text-2xl mt-3">
              {s.positioning.title}
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-6 sm:col-span-2 -mt-2">
            <Reveal delay={0.05}>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-accent-soft">
                  {s.positioning.isTitle}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {s.positioning.is.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-foreground/90">
                      <Check size={16} className="text-accent-soft shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                  {s.positioning.isNotTitle}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {s.positioning.isNot.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-muted">
                      <X size={16} className="text-muted shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-4xl mx-auto px-6 py-20">
          <Reveal>
            <span className="section-label">{s.status.label}</span>
            <h2 className="font-display font-semibold text-2xl mt-3">
              {s.status.title}
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            <Reveal delay={0.05}>
              <ul className="space-y-2.5">
                {s.status.is.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-foreground/90">
                    <Check size={16} className="text-accent-soft shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="space-y-2.5">
                {s.status.isNot.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-muted">
                    <X size={16} className="text-muted shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
