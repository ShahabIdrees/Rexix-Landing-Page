"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Camera, MessageCircle, ThumbsUp } from "lucide-react";
import { AppScreenshot } from "@/components/mockups/app-screenshot";
import { Avatar, ProductPhoto, Stars } from "@/components/graphics/primitives";
import type { MarketingStats } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Props = {
  stats: MarketingStats;
};

export function HeroSection({ stats }: Props) {
  const { dict } = useI18n();
  const { hero } = dict;
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  const reviewLabel =
    stats.review_count > 0
      ? `${stats.review_count.toLocaleString()} ${hero.reviewsLive}`
      : hero.privateBeta;

  return (
    <section
      id="top"
      className="relative flex flex-col overflow-hidden pt-24 pb-12 lg:min-h-dvh lg:pt-16 lg:pb-16"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-bg" />
      <div
        aria-hidden
        className="hero-halo hero-halo--accent pointer-events-none absolute -top-[18%] -left-[12%] h-[75%] w-[60%]"
      />
      <div
        aria-hidden
        className="hero-halo hero-halo--secondary pointer-events-none absolute right-[-8%] bottom-[-12%] h-[60%] w-[50%]"
      />
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 2xl:max-w-[min(92vw,104rem)]">
        <div
          className={cn(
            "max-w-xl transition-all duration-700 ease-out",
            entered ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
          )}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent-soft/80 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-accent uppercase backdrop-blur-sm">
            <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
            {reviewLabel}
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.04] font-extrabold tracking-tight text-text">
            {hero.titleTop}{" "}
            <span className="font-[family-name:var(--font-serif)] text-[1.08em] font-normal tracking-normal text-accent italic">
              {hero.titleAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-text-muted sm:text-lg">
            {hero.sub}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#join"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3.5 sm:py-3 text-sm font-semibold text-white shadow-[0_0_40px_rgba(255,71,87,0.35)] transition hover:brightness-110"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover:translate-x-full" />
              {hero.ctaEarly}
            </a>
            <a
              href="#how"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-bg-soft px-5 py-3.5 sm:py-3 text-sm font-semibold text-text transition hover:border-text/30 hover:bg-bg-card"
            >
              {hero.ctaHow}
              <ArrowDown size={16} />
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-8 sm:justify-start">
            {hero.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-border bg-bg-elevated/70 px-3 py-1 text-xs font-medium text-text-muted backdrop-blur"
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={cn(
            "transition-all duration-1000 ease-out",
            entered ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
          )}
          style={{ transitionDelay: "160ms" }}
        >
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

/** Phone with the real feed, orbited by the building blocks of a review. */
function HeroVisual() {
  const { dict } = useI18n();
  const f = dict.hero.float;
  return (
    <div className="relative mx-auto h-[430px] w-full max-w-[460px] sm:h-[620px]" dir="ltr">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,71,87,0.28) 0%, rgba(83,82,237,0.12) 45%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="absolute top-0 left-1/2 h-full w-[212px] -translate-x-1/2 drop-shadow-[0_40px_70px_rgba(0,0,0,0.35)] sm:w-[305px]">
        <AppScreenshot
          light="/vouch-app-01-home-feed-light.png"
          dark="/vouch-app-01-home-feed-dark.png"
          alt={dict.hero.phoneAlt}
          sizes="310px"
          priority
        />
      </div>

      {/* Rating */}
      <FloatCard className="animate-float top-[14%] left-0 sm:top-[9%]">
        <p className="text-[10px] font-semibold tracking-[0.12em] text-text-muted uppercase">
          {f.rating}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-text">
            4.5
          </span>
          <Stars value={4} size={14} />
        </div>
      </FloatCard>

      {/* Photos */}
      <FloatCard className="animate-float-delayed top-[38%] -right-1 hidden sm:block sm:right-0">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-text">
          <Camera size={13} className="text-accent" />
          {f.photos}
        </div>
        <div className="mt-2 flex gap-1.5">
          {([0, 1, 2] as const).map((v) => (
            <span key={v} className="h-11 w-11 overflow-hidden rounded-lg">
              <ProductPhoto variant={v} />
            </span>
          ))}
        </div>
      </FloatCard>

      {/* Helpful */}
      <FloatCard className="animate-float top-[64%] -left-2 hidden sm:block sm:left-[-4%]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-accent">
            <ThumbsUp size={15} />
          </span>
          <p className="text-xs text-text-muted">
            <span className="block font-[family-name:var(--font-display)] text-base font-bold text-text">
              24
            </span>
            {f.helpful}
          </p>
        </div>
      </FloatCard>

      {/* Conversation */}
      <FloatCard className="animate-float-delayed right-0 bottom-[8%] max-w-[210px] sm:bottom-[3%] sm:max-w-[230px]">
        <div className="flex items-start gap-2">
          <Avatar initials="AR" tone="secondary" className="h-6 w-6 text-[9px]" />
          <p className="rounded-xl rounded-tl-sm bg-bg-soft px-2.5 py-1.5 text-[11px] leading-snug text-text">
            {f.question}
          </p>
        </div>
        <div className="mt-1.5 flex items-start justify-end gap-2">
          <p className="rounded-xl rounded-tr-sm bg-accent px-2.5 py-1.5 text-[11px] leading-snug text-white">
            {f.answer}
          </p>
          <MessageCircle size={14} className="mt-1 shrink-0 text-accent" />
        </div>
      </FloatCard>
    </div>
  );
}

function FloatCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute z-10 rounded-2xl border border-border bg-bg-elevated/90 p-3 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)] backdrop-blur-md",
        className,
      )}
    >
      {children}
    </div>
  );
}
