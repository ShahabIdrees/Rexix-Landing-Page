"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Compass, PenLine, SearchCheck } from "lucide-react";
import { AppScreenshot } from "@/components/mockups/app-screenshot";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const BEATS = [
  {
    id: "discover",
    step: "01",
    icon: Compass,
    light: "/vouch-app-02-explore-light.png",
    dark: "/vouch-app-02-explore-dark.png",
    glow: "rgba(83, 82, 237, 0.32)",
  },
  {
    id: "check",
    step: "02",
    icon: SearchCheck,
    light: "/vouch-app-04-product-reviews-light.png",
    dark: "/vouch-app-04-product-reviews-dark.png",
    glow: "rgba(255, 195, 18, 0.24)",
  },
  {
    id: "vouch",
    step: "03",
    icon: PenLine,
    light: "/vouch-app-06-write-a-review-light.png",
    dark: "/vouch-app-06-write-a-review-dark.png",
    glow: "rgba(255, 71, 87, 0.35)",
  },
] as const;

function PhoneStage({ active }: { active: number }) {
  const { dict } = useI18n();
  const beat = dict.how.steps[active];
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
                alt={dict.how.steps[index].alt}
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

export function HowSection() {
  const { dict } = useI18n();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState(0);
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
    <section id="how" ref={sectionRef} className="relative border-t border-border">
      {/* Phones / tablets: one step at a time behind a segmented control */}
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:hidden">
        <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
          {dict.how.kicker}
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl">
          {dict.how.title}
        </h2>

        <div
          role="tablist"
          aria-label={dict.how.kicker}
          className="mt-8 grid grid-cols-3 gap-1 rounded-full border border-border bg-bg-soft p-1"
        >
          {BEATS.map((frame, index) => {
            const Icon = frame.icon;
            const selected = tab === index;
            return (
              <button
                key={frame.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(index)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-full py-2.5 text-sm font-semibold transition",
                  selected ? "bg-accent text-white shadow" : "text-text-muted",
                )}
              >
                <Icon size={15} />
                {dict.how.steps[index].label}
              </button>
            );
          })}
        </div>

        <div className="relative mt-8 flex justify-center">
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-[background] duration-700"
            style={{ background: `radial-gradient(circle, ${BEATS[tab].glow}, transparent 70%)` }}
          />
          <div className="relative h-[400px] w-[197px]">
            {BEATS.map((frame, index) => (
              <div
                key={frame.id}
                aria-hidden={index !== tab}
                className={cn(
                  "absolute inset-0 transition-all duration-500",
                  index === tab ? "scale-100 opacity-100" : "scale-[0.96] opacity-0",
                )}
              >
                <AppScreenshot light={frame.light} dark={frame.dark} alt={dict.how.steps[index].alt} sizes="200px" />
              </div>
            ))}
          </div>
        </div>

        <div key={tab} className="animate-fade-up mt-6 text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
            {dict.how.step} {BEATS[tab].step}
          </p>
          <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-text">
            {dict.how.steps[tab].title}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-text-muted">
            {dict.how.steps[tab].body}
          </p>
        </div>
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
              {dict.how.kicker}
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
              {dict.how.title}
            </h2>

            {/* Vertical stepper — every step visible, active one expanded */}
            <ol className="relative mt-10 space-y-2">
              <span aria-hidden className="absolute top-6 bottom-6 start-[30px] w-px bg-border" />
              {BEATS.map((frame, index) => {
                const beat = dict.how.steps[index];
                const isActive = active === index;
                const Icon = frame.icon;
                return (
                  <li key={frame.id} className="relative">
                    <button
                      type="button"
                      onClick={() => jumpTo(index)}
                      className={cn(
                        "flex w-full gap-4 rounded-2xl p-2 text-start transition",
                        isActive ? "" : "opacity-55 hover:opacity-90",
                      )}
                    >
                      <span
                        className={cn(
                          "relative z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border transition ms-[7px] mt-0.5",
                          index <= active
                            ? "border-accent bg-accent text-white"
                            : "border-border bg-bg text-text-muted",
                        )}
                      >
                        <Icon size={15} />
                      </span>
                      <span className="block">
                        <span className="block text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                          {dict.how.step} {frame.step} · {beat.label}
                        </span>
                        <span className="mt-1 block font-[family-name:var(--font-display)] text-xl leading-snug font-bold text-text 2xl:text-2xl">
                          {beat.title}
                        </span>
                        <span
                          className={cn(
                            "grid transition-all duration-500",
                            isActive ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <span className="overflow-hidden text-[15px] leading-relaxed text-text-muted">
                            {beat.body}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <p className="mt-8 text-xs tracking-wide text-text/35 uppercase">
              {dict.how.scrollHint}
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
