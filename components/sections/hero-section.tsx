"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, Check, Star } from "lucide-react";
import { PhoneStoryCluster } from "@/components/mockups/phone-story-cluster";
import type { MarketingStats } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Props = {
  stats: MarketingStats;
};

export function HeroSection({ stats }: Props) {
  const { dict } = useI18n();
  const { hero } = dict;
  const [line, setLine] = useState(0);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLine((i) => (i + 1) % hero.lines.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [hero.lines.length]);

  const reviewLabel =
    stats.review_count > 0
      ? `${stats.review_count.toLocaleString()} ${hero.reviewsLive}`
      : hero.privateBeta;

  return (
    <section
      id="top"
      className="hero-shell relative flex min-h-dvh flex-col overflow-hidden pt-20 pb-10 sm:pb-14"
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-3 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-2 2xl:max-w-[min(92vw,104rem)]">
        <div
          className={cn(
            "relative z-10 max-w-xl py-7 transition-all duration-700 ease-out sm:py-10 lg:py-0",
            entered ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
          )}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3.5 py-2 text-xs font-semibold text-text shadow-sm">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-accent" />
            {reviewLabel}
          </div>

          <p className="mb-3 font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.22em] text-accent uppercase">
            Vouch · Real life, reviewed
          </p>

          <h1 className="max-w-[12ch] font-[family-name:var(--font-display)] text-[clamp(3.2rem,6.3vw,6.6rem)] leading-[0.93] font-extrabold tracking-[-0.065em] text-text text-balance">
            {hero.titleTop}
            <br />
            <span className="hero-title-accent">{hero.titleAccent}</span>
          </h1>

          <div className="relative mt-5 h-12 max-w-md overflow-hidden">
            {hero.lines.map((text, i) => (
              <p
                key={text}
                className={cn(
                  "absolute inset-x-0 text-base leading-relaxed text-text-muted transition-all duration-700 sm:text-lg",
                  i === line
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0",
                )}
              >
                {text}
              </p>
            ))}
          </div>

          <p className="mt-2 max-w-md text-sm leading-relaxed text-text-muted sm:text-base">
            {hero.sub}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#join"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(254,71,87,0.24)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
            >
              {hero.ctaEarly}
              <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#story"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-semibold text-text transition hover:text-accent"
            >
              {hero.ctaStory}
            </a>
          </div>

          <dl className="mt-9 hidden max-w-md grid-cols-3 gap-3 border-t border-border pt-5 sm:grid">
            {hero.stats.map((item, i) => (
              <div
                key={item.k}
                className={cn(
                  "transition-all duration-700",
                  entered
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0",
                )}
                style={{ transitionDelay: `${350 + i * 100}ms` }}
              >
                <dt className="text-[10px] font-semibold tracking-wide text-text-muted uppercase sm:text-xs">
                  {item.k}
                </dt>
                <dd className="mt-1 text-sm font-bold text-text sm:text-base">
                  {item.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className={cn(
            "hero-visual relative -mt-20 flex min-h-[300px] items-center justify-center transition-all duration-1000 ease-out sm:mt-0 sm:min-h-[540px] lg:min-h-[680px] lg:justify-end",
            entered ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0",
          )}
          style={{ transitionDelay: "160ms" }}
        >
          <div aria-hidden className="hero-orbit hero-orbit--outer" />
          <div aria-hidden className="hero-orbit hero-orbit--inner" />
          <div aria-hidden className="hero-sticker hero-sticker--top animate-float">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white"><Star size={15} fill="currentColor" /></span>
            <span><strong className="block text-sm">Real reviews</strong><small className="text-text-muted">People, not promos</small></span>
          </div>
          <div aria-hidden className="hero-sticker hero-sticker--bottom animate-float-delayed max-sm:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-soft text-accent"><Check size={17} strokeWidth={3} /></span>
            <span><strong className="block text-sm">The full picture</strong><small className="text-text-muted">Photos. Context. Details.</small></span>
          </div>
          <PhoneStoryCluster className="relative z-10 w-full max-w-[560px] scale-[0.83] sm:scale-95 lg:scale-100" />
        </div>
      </div>
    </section>
  );
}
