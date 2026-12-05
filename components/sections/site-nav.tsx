"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, dict } = useI18n();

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
      <div className="mx-auto flex h-16 max-w-6xl 2xl:max-w-[min(92vw,104rem)] items-center justify-between px-5 sm:px-8">
        <a href="/#top" className="flex items-center gap-2">
          <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[-0.07em] text-accent">
            Vouch
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-text-muted md:flex">
          <a href="/#story" className="transition hover:text-text">
            {dict.nav.story}
          </a>
          <a href="/#features" className="transition hover:text-text">
            {dict.nav.features}
          </a>
          <a href="/#how" className="transition hover:text-text">
            {dict.nav.how}
          </a>
          <a href="/#join" className="transition hover:text-text">
            {dict.nav.join}
          </a>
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
            aria-label={theme === "dark" ? dict.nav.themeToLight : dict.nav.themeToDark}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-soft text-text-muted transition hover:text-text"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="/#join"
            className="shrink-0 whitespace-nowrap rounded-full bg-accent px-3 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(254,71,87,0.35)] transition hover:brightness-110 sm:px-4 sm:text-sm"
          >
            <span className="sm:hidden">{dict.nav.join}</span>
            <span className="hidden sm:inline">{dict.nav.earlyAccess}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
