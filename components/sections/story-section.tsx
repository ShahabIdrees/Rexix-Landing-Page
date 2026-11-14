"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IPhoneFrame } from "@/components/mockups/iphone-frame";
import { HomeFeedScreen } from "@/components/mockups/home-feed-screen";
import { ReviewDetailScreen } from "@/components/mockups/review-detail-screen";
import { ProductScreen } from "@/components/mockups/product-screen";
import { cn } from "@/lib/utils";

const BEATS = [
  {
    id: "doubt",
    step: "01",
    label: "The almost-buy",
    title: "Marketing said yes. Your gut said wait.",
    body: "A perfect product page. Five-star widgets. Zero signal. You close the tab — again.",
    Screen: HomeFeedScreen,
    glow: "rgba(255, 71, 87, 0.35)",
  },
  {
    id: "signal",
    step: "02",
    label: "The receipt",
    title: "Someone already lived with it.",
    body: "On Vouch, reviews come with photos, context, and the messy middle — heel linings, battery life, what support actually did.",
    Screen: ReviewDetailScreen,
    glow: "rgba(83, 82, 237, 0.32)",
  },
  {
    id: "decide",
    step: "03",
    label: "The call",
    title: "Buy smarter. Or walk away proud.",
    body: "Product pages roll ratings, photos, and conversation into one place — so the decision finally feels earned.",
    Screen: ProductScreen,
    glow: "rgba(255, 195, 18, 0.22)",
  },
] as const;

function PhoneStage({ active }: { active: number }) {
  return (
    <div className="relative flex flex-col items-center">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-[background] duration-700"
        style={{
          background: `radial-gradient(circle, ${BEATS[active].glow}, transparent 70%)`,
        }}
      />

      <div className="relative h-[min(520px,62vh)] w-[254px] sm:h-[min(560px,64vh)] sm:w-[274px]">
        {BEATS.map((beat, index) => {
          const Screen = beat.Screen;
          const isActive = index === active;
          return (
            <div
              key={beat.id}
              className={cn(
                "absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive
                  ? "z-10 translate-y-0 scale-100 opacity-100"
                  : "z-0 translate-y-3 scale-[0.96] opacity-0",
              )}
              aria-hidden={!isActive}
            >
              <IPhoneFrame>
                <Screen />
              </IPhoneFrame>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-2">
        {BEATS.map((beat, index) => (
          <span
            key={beat.id}
            className={cn(
              "h-1.5 rounded-full transition-all duration-500",
              index === active ? "w-7 bg-accent" : "w-1.5 bg-white/20",
            )}
          />
        ))}
      </div>
      <p className="mt-3 text-sm text-text-muted">
        <span className="text-white/80">{BEATS[active].step}</span>
        <span className="mx-2 text-white/20">·</span>
        {BEATS[active].label}
      </p>
    </div>
  );
}

export function StorySection() {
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
    <section
      id="story"
      ref={sectionRef}
      className="relative border-t border-white/5"
      // Tall enough that each chapter gets ~one viewport of scroll room
      style={{ minHeight: `${BEATS.length * 100}vh` }}
    >
      <div className="sticky top-0 flex min-h-dvh items-center overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(255,71,87,0.08),transparent_55%)]"
        />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
          <div>
            <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
              The Vouch loop
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A story every shopper already knows
            </h2>

            {/* Chapter nav */}
            <div className="mt-8 flex flex-wrap gap-2">
              {BEATS.map((beat, index) => (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => jumpTo(index)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase transition",
                    active === index
                      ? "bg-accent text-white"
                      : "border border-white/10 bg-white/[0.03] text-white/45 hover:text-white/80",
                  )}
                >
                  {beat.step} {beat.label}
                </button>
              ))}
            </div>

            {/* Active chapter copy — crossfade, one at a time */}
            <div className="relative mt-10 min-h-[180px]">
              {BEATS.map((beat, index) => (
                <div
                  key={beat.id}
                  className={cn(
                    "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    active === index
                      ? "relative translate-y-0 opacity-100"
                      : "pointer-events-none absolute inset-x-0 top-0 translate-y-3 opacity-0",
                  )}
                >
                  <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                    Chapter {beat.step}
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-[1.85rem]">
                    {beat.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-text-muted">
                    {beat.body}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-xs tracking-wide text-white/30 uppercase">
              Scroll to move through the loop
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <PhoneStage active={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
