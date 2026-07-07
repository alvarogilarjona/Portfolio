"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-muted">
        <span>{t.footer.built}</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
