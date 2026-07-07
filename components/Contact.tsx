"use client";

import { Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import Reveal from "./Reveal";

function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45z" />
    </svg>
  );
}

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32 text-center">
        <Reveal className="flex flex-col items-center">
          <span className="section-label">{t.contact.label}</span>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl mt-4 max-w-2xl">
            {t.contact.title}
          </h2>
          <p className="text-muted mt-4 max-w-md">{t.contact.description}</p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="mailto:alvarogilarjona@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-sm text-white hover:bg-accent-soft hover:text-background transition-colors"
            >
              <Mail size={16} />
              {t.contact.email}
            </a>
            <a
              href="https://www.linkedin.com/in/alvarogilarjona"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium text-sm hover:border-accent-soft transition-colors"
            >
              <LinkedInIcon size={16} />
              {t.contact.linkedin}
            </a>
            <a
              href="https://github.com/alvarogilarjona"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium text-sm hover:border-accent-soft transition-colors"
            >
              <GitHubIcon size={16} />
              GitHub
            </a>
          </div>

          <p className="mt-10 font-mono text-xs text-muted flex items-center gap-1.5">
            <MapPin size={13} />
            {t.contact.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
