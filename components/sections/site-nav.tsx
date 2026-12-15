"use client";

import { VouchLogo } from "@/components/brand/vouch-logo";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  // Server renders without knowing the stored theme; match it until mounted.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, dict } = useI18n();
  const isDark = mounted ? theme === "dark" : true;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-bg/90 shadow-sm backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl 2xl:max-w-[min(92vw,104rem)] items-center justify-between px-5 sm:px-8">
        <a href="/#top" aria-label={dict.nav.home} className="flex items-center">
          <VouchLogo />
        </a>

        <nav className="hidden items-center gap-7 text-sm text-text-muted lg:flex">
          {(
            [
              ["problem", dict.nav.problem],
              ["how", dict.nav.how],
              ["features", dict.nav.features],
              ["brands", dict.nav.brands],
              ["faq", dict.nav.faq],
            ] as const
          ).map(([id, label]) => (
            <a key={id} href={`/#${id}`} className="transition hover:text-text">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div
            role="group"
            aria-label={dict.nav.langLabel}
            className="flex items-center rounded-full border border-border bg-bg-soft p-0.5 text-xs font-semibold"
          >
            {(["en", "ur"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={cn(
                  "rounded-full px-2.5 py-1 transition",
                  lang === l ? "bg-accent text-white" : "text-text-muted hover:text-text",
                )}
              >
                {l === "en" ? "EN" : "اردو"}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? dict.nav.themeToLight : dict.nav.themeToDark}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-soft text-text-muted transition hover:text-text"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="/#join"
            className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white sm:inline-flex shadow-[0_0_24px_rgba(255,71,87,0.35)] transition hover:brightness-110"
          >
            {dict.nav.earlyAccess}
          </a>
        </div>
      </div>
    </header>
  );
}
