"use client";

import { BadgeCheck, LayoutGrid, LineChart, MessagesSquare } from "lucide-react";
import { AppScreenshot } from "@/components/mockups/app-screenshot";
import { Stars } from "@/components/graphics/primitives";
import { Reveal } from "@/components/ui/reveal";
import { useI18n } from "@/lib/i18n";

const ICONS = [LayoutGrid, LineChart, MessagesSquare, BadgeCheck];

export function BrandsSection() {
  const { dict } = useI18n();
  const b = dict.brands;

  return (
    <section id="brands" className="relative scroll-mt-16 overflow-hidden border-t border-border py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,rgba(83,82,237,0.14),transparent_55%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] 2xl:max-w-[min(92vw,104rem)]">
        <Reveal className="relative order-2 mx-auto h-[420px] w-full max-w-[380px] sm:h-[560px] lg:order-1">
          <div className="absolute top-0 left-1/2 h-full w-[206px] -translate-x-1/2 sm:w-[275px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
            <AppScreenshot
              light="/vouch-app-08-brand-profile-light.png"
              dark="/vouch-app-08-brand-profile-dark.png"
              alt={b.alt}
              sizes="280px"
            />
          </div>
          {/* Sentiment snapshot — what a brand learns at a glance */}
          <div className="animate-float absolute bottom-[12%] -left-2 z-10 w-44 rounded-2xl border border-border bg-bg-elevated/95 p-3 sm:w-52 sm:p-4 shadow-xl backdrop-blur" dir="ltr">
            <div className="flex items-baseline gap-2">
              <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-text">4.5</span>
              <Stars value={4} size={13} />
            </div>
            <div className="mt-3 space-y-1.5">
              {[72, 18, 6, 2, 2].map((pct, i) => (
                <div key={i} className="flex items-center gap-2 text-[10px] text-text-muted">
                  <span className="w-2">{5 - i}</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-text/10">
                    <span className="block h-full rounded-full bg-star" style={{ width: `${pct}%` }} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="text-sm font-medium tracking-[0.18em] text-secondary uppercase">{b.kicker}</p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
              {b.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">{b.sub}</p>
          </Reveal>

          <ul className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6">
            {b.points.map((pt, i) => {
              const Icon = ICONS[i];
              return (
                <Reveal key={pt.title} as="li" delay={i * 80} className="flex gap-4 sm:block">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-text sm:mt-3">{pt.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-muted">{pt.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>

          <Reveal delay={200} className="mt-8 sm:mt-10">
            <a
              href="#join"
              className="flex w-full items-center justify-center rounded-full border border-secondary/50 sm:inline-flex sm:w-auto bg-secondary/10 px-5 py-3 text-sm font-semibold text-text transition hover:bg-secondary/20"
            >
              {b.cta}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
