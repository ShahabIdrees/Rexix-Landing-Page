"use client";

import { useI18n } from "@/lib/i18n";

const LAST_UPDATED = "November 15, 2026";

export function PrivacyContent() {
  const { dict } = useI18n();
  const p = dict.privacy;

  return (
    <article className="relative mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
      <header className="border-b border-border pb-10">
        <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
          {p.legal}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-text sm:text-5xl">
          {p.title}
        </h1>
        <p className="mt-4 text-sm text-text-muted">
          {p.lastUpdated}: {LAST_UPDATED}
        </p>
      </header>

      <div className="mt-10 space-y-10">
        {p.sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-text">
              {section.title}
            </h2>
            <div className="mt-3 space-y-3">
              {section.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="text-[15px] leading-relaxed text-text-muted"
                >
                  {paragraph.replaceAll("LAST_UPDATED_DATE", LAST_UPDATED)}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
