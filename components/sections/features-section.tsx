"use client";

import { Camera, MessageCircle, Radio, Store } from "lucide-react";
import { AppScreenshot } from "@/components/mockups/app-screenshot";
import { Reveal } from "@/components/ui/reveal";
import { useI18n } from "@/lib/i18n";

const MOMENTS = [
  {
    icon: Camera,
    light: "/vouch-app-05-review-comments-light.png",
    dark: "/vouch-app-05-review-comments-dark.png",
  },
  {
    icon: Radio,
    light: "/vouch-app-01-home-feed-light.png",
    dark: "/vouch-app-01-home-feed-dark.png",
  },
  {
    icon: MessageCircle,
    light: "/vouch-app-07-notifications-light.png",
    dark: "/vouch-app-07-notifications-dark.png",
  },
  {
    icon: Store,
    light: "/vouch-app-08-brand-profile-light.png",
    dark: "/vouch-app-08-brand-profile-dark.png",
  },
];

export function FeaturesSection() {
  const { dict } = useI18n();
  return (
    <section id="features" className="relative overflow-hidden border-t border-border bg-bg-elevated py-16 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 h-72 w-72 translate-x-1/3 -translate-y-1/4 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl 2xl:max-w-[min(92vw,104rem)] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
            {dict.features.kicker}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
            {dict.features.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {MOMENTS.map((m, i) => {
            const moment = dict.features.moments[i];
            return (
              <Reveal
                key={moment.title}
                delay={i * 90}
                as="article"
                className="group relative bg-bg-elevated p-7 transition hover:bg-bg-card sm:p-8"
              >
                <div className="mb-5 flex justify-center">
                  <div className="relative h-[305px] w-[150px]">
                    <AppScreenshot
                      light={m.light}
                      dark={m.dark}
                      alt={moment.alt}
                      sizes="150px"
                    />
                  </div>
                </div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent transition duration-500 group-hover:scale-110">
                    <m.icon size={18} />
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-text-muted uppercase">
                    {moment.kicker}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-text">
                  {moment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {moment.body}
                </p>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent to-transparent transition duration-500 group-hover:scale-x-100"
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
