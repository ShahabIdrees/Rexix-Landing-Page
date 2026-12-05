"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AppScreenshot } from "@/components/mockups/app-screenshot";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const BEATS = [
  {
    id: "doubt",
    step: "01",
    light: "/vouch-app-01-home-feed-light.png",
    dark: "/vouch-app-01-home-feed-dark.png",
    glow: "rgba(255, 71, 87, 0.35)",
  },
  {
    id: "signal",
    step: "02",
    light: "/vouch-app-05-review-comments-light.png",
    dark: "/vouch-app-05-review-comments-dark.png",
    glow: "rgba(83, 82, 237, 0.32)",
  },
  {
    id: "decide",
    step: "03",
    light: "/vouch-app-03-product-details-light.png",
    dark: "/vouch-app-03-product-details-dark.png",
    glow: "rgba(255, 195, 18, 0.22)",
  },
] as const;

function PhoneStage({ active }: { active: number }) {
  const { dict } = useI18n();
  const beat = dict.story.beats[active];
  const visuals = BEATS[active];
  return (
    <div className="relative flex flex-col items-center">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-[background] duration-700"
        style={{
          background: `radial-gradient(circle, ${visuals.glow}, transparent 70%)`,
        }}
      />

      <div className="relative h-[min(640px,72vh)] w-[315px]">
        {BEATS.map((frame, index) => {
          const isActive = index === active;
          return (
            <div
              key={frame.id}
              className={cn(
                "absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive
                  ? "z-10 translate-y-0 scale-100 opacity-100"
                  : "z-0 translate-y-3 scale-[0.96] opacity-0",
              )}
              aria-hidden={!isActive}
            >
              <AppScreenshot
                light={frame.light}
                dark={frame.dark}
                alt={dict.story.beats[index].alt}
                sizes="320px"
              />
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-2">
        {BEATS.map((frame, index) => (
          <span
            key={frame.id}
            className={cn(
              "h-1.5 rounded-full transition-all duration-500",
              index === active ? "w-7 bg-accent" : "w-1.5 bg-text/20",
            )}
          />
        ))}
      </div>
      <p className="mt-3 text-sm text-text-muted">
        <span className="text-text">{visuals.step}</span>
        <span className="mx-2 text-text/25">·</span>
        {beat.label}
      </p>
    </div>
  );
}

export function StorySection() {
  const { dict } = useI18n();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const setActiveSafe = useCallback((next: number) => {
    if (next === activeRef.current) return;
    activeRef.current = next;
    setActive(next);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(rect.height - window.innerHeight, 1);
      // How far we've scrolled through this section (0 → 1)
      const raw = (-rect.top) / scrollable;
      const progress = Math.min(1, Math.max(0, raw));
      const index = Math.min(
        BEATS.length - 1,
        Math.floor(progress * BEATS.length),
      );
      setActiveSafe(index);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [setActiveSafe]);

  const jumpTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const scrollable = Math.max(rect.height - window.innerHeight, 1);
    // Land in the middle of the target chapter band
    const target =
      absoluteTop + ((index + 0.35) / BEATS.length) * scrollable;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section id="story" ref={sectionRef} className="relative border-t border-border">
      {/* Mobile / tablet: stacked beats */}
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:hidden 2xl:max-w-[min(92vw,104rem)]">
        <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
          {dict.story.kicker}
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
          {dict.story.title}
        </h2>
        <ol className="mt-10 space-y-8">
          {BEATS.map((frame, i) => {
            const beat = dict.story.beats[i];
            return (
              <li
                key={frame.id}
                className="overflow-hidden rounded-3xl border border-border bg-bg-elevated"
              >
                <div className="relative mx-auto h-[440px] w-[216px] bg-bg-soft">
                  <AppScreenshot
                    light={frame.light}
                    dark={frame.dark}
                    alt={beat.alt}
                    sizes="220px"
                  />
                </div>
                <div className="px-6 pt-2 pb-6">
                  <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                    {frame.step} · {beat.label}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl leading-[1.3] font-bold text-text">
                    {beat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {beat.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Desktop: scroll-driven sticky story — each chapter gets ~one viewport */}
      <div className="lg:[min-height:300vh]">
      <div className="sticky top-0 hidden min-h-dvh items-center overflow-hidden lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(255,71,87,0.08),transparent_55%)]"
        />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20 2xl:max-w-[min(92vw,104rem)]">
          <div>
            <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
              {dict.story.kicker}
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
              {dict.story.title}
            </h2>

            {/* Chapter nav */}
            <div className="mt-8 flex flex-wrap gap-2">
              {BEATS.map((frame, index) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => jumpTo(index)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase transition",
                    active === index
                      ? "bg-accent text-white"
                      : "border border-border bg-bg-soft text-text-muted hover:text-text",
                  )}
                >
                  {frame.step} {dict.story.beats[index].label}
                </button>
              ))}
            </div>

            {/* Active chapter copy — crossfade, one at a time */}
            <div className="relative mt-10 min-h-[180px]">
              {BEATS.map((frame, index) => {
                const beat = dict.story.beats[index];
                return (
                  <div
                    key={frame.id}
                    className={cn(
                      "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      active === index
                        ? "relative translate-y-0 opacity-100"
                        : "pointer-events-none absolute inset-x-0 top-0 translate-y-3 opacity-0",
                    )}
                  >
                    <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                      {dict.story.chapter} {frame.step}
                    </p>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-[1.25] font-bold text-text sm:text-[1.85rem]">
                      {beat.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-text-muted">
                      {beat.body}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="mt-8 text-xs tracking-wide text-text/35 uppercase">
              {dict.story.scrollHint}
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <PhoneStage active={active} />
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
