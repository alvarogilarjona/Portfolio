"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Nav({ variant = "home" }: { variant?: "home" | "sub" }) {
  const { t, locale, toggleLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  const links =
    variant === "home"
      ? [
          { href: "#about", label: t.nav.about },
          { href: "#fixedgap", label: t.nav.fixedgap },
          { href: "#experience", label: t.nav.experience },
          { href: "#achievements", label: t.nav.achievements },
          { href: "#education", label: t.nav.education },
          { href: "#skills", label: t.nav.skills },
          { href: "#contact", label: t.nav.contact },
        ]
      : [];

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-display font-semibold text-sm tracking-tight text-foreground hover:text-accent-soft transition-colors"
        >
          álvaro<span className="text-accent">.</span>gil
        </Link>

        {links.length > 0 && (
          <ul className="hidden md:flex items-center gap-7 font-mono text-xs uppercase tracking-wider text-muted">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-foreground transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center gap-4">
          <button
            onClick={toggleLocale}
            className="font-mono text-xs border border-border rounded-full px-3 py-1.5 text-muted hover:text-foreground hover:border-accent-soft transition-colors"
            aria-label="Toggle language"
          >
            {locale === "es" ? "EN" : "ES"}
          </button>
          {links.length > 0 && (
            <button
              className="md:hidden text-muted"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>
      </nav>

      {open && links.length > 0 && (
        <ul className="md:hidden flex flex-col gap-1 px-6 pb-4 font-mono text-sm text-muted">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block py-2 hover:text-foreground transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
