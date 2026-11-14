"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { PhoneStoryCluster } from "@/components/mockups/phone-story-cluster";
import type { MarketingStats } from "@/lib/api";
import { cn } from "@/lib/utils";

type Props = {
  stats: MarketingStats;
};

const LINES = [
  "You almost bought it.",
  "Then one honest review changed everything.",
];

export function HeroSection({ stats }: Props) {
  const [line, setLine] = useState(0);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLine((i) => (i + 1) % LINES.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, []);

  const reviewLabel =
    stats.review_count > 0
      ? `${stats.review_count.toLocaleString()} real reviews live`
      : "Private beta · seats opening in waves";

  return (
    <section
      id="top"
      className="relative flex h-dvh max-h-dvh flex-col overflow-hidden pt-16"
    >
      {/* Smooth layered halos — multi-stop radials, no grain texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[#070708]"
      />
      <div
        aria-hidden
        className="hero-halo hero-halo--accent pointer-events-none absolute -top-[18%] -left-[12%] h-[75%] w-[60%]"
      />
      <div
        aria-hidden
        className="hero-halo hero-halo--secondary pointer-events-none absolute right-[-8%] bottom-[-12%] h-[60%] w-[50%]"
      />
      <div
        aria-hidden
        className="hero-halo hero-halo--soft pointer-events-none absolute top-[30%] left-[30%] h-[45%] w-[45%]"
      />

      <div className="relative mx-auto grid h-full w-full max-w-6xl flex-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 xl:gap-12">
        <div
          className={cn(
            "max-w-xl transition-all duration-700 ease-out",
            entered ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
          )}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent-soft/80 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-accent uppercase backdrop-blur-sm">
            <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
            {reviewLabel}
          </div>

          <p className="mb-2 font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.28em] text-white/55 uppercase">
            Vouch
          </p>

          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.15rem,4.2vw,3.35rem)] leading-[1.02] font-extrabold tracking-tight text-white">
            Know before
            <br />
            <span className="font-[family-name:var(--font-serif)] text-[1.08em] font-normal tracking-normal text-accent italic">
              you buy.
            </span>
          </h1>

          <div className="relative mt-4 h-12 overflow-hidden">
            {LINES.map((text, i) => (
              <p
                key={text}
                className={cn(
                  "absolute inset-x-0 text-[15px] leading-snug text-text-muted transition-all duration-700 sm:text-base",
                  i === line
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0",
                )}
              >
                {text}
              </p>
            ))}
          </div>

          <p className="mt-1 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            Photo-backed reviews from real people — not star spam. Scroll a feed
            that feels social, open a product, and decide with receipts.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#join"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_40px_rgba(255,71,87,0.35)] transition hover:brightness-110"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover:translate-x-full" />
              Get early access
            </a>
            <a
              href="#story"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              See the story
              <ArrowDownRight size={16} />
            </a>
          </div>

          <dl className="mt-7 grid max-w-md grid-cols-3 gap-3 border-t border-white/10 pt-5">
            {[
              { k: "Signal", v: "Over noise" },
              { k: "Photos", v: "Not fluff" },
              { k: "Brands", v: "Get clarity" },
            ].map((item, i) => (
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
                <dt className="text-[10px] tracking-wide text-accent uppercase">
                  {item.k}
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-white/90">
                  {item.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className={cn(
            "flex h-full min-h-0 items-center justify-center transition-all duration-1000 ease-out lg:justify-end",
            entered ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0",
          )}
          style={{ transitionDelay: "160ms" }}
        >
          <PhoneStoryCluster className="w-full max-w-[520px] scale-[0.82] sm:scale-90 lg:scale-100" />
        </div>
      </div>
    </section>
  );
}
