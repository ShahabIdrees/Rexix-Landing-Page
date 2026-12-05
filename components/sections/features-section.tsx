"use client";

import { Camera, MessageCircle, Radio, Store } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useI18n } from "@/lib/i18n";

const MOMENTS = [
  { icon: Camera },
  { icon: Radio },
  { icon: MessageCircle },
  { icon: Store },
];

export function FeaturesSection() {
  const { dict } = useI18n();
  return (
    <section id="features" className="relative overflow-hidden border-t border-border bg-bg-elevated py-16 sm:py-20">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 2xl:max-w-[min(92vw,104rem)]">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
            {dict.features.kicker}
          </p>
          <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
            {dict.features.title}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5">
          {MOMENTS.map((moment, i) => {
            const copy = dict.features.moments[i];
            return (
              <Reveal
                key={copy.title}
                delay={i * 80}
                as="article"
                className="group flex flex-col rounded-2xl border border-border bg-bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent transition duration-300 group-hover:scale-105">
                    <moment.icon size={19} aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-text-muted uppercase">
                    {copy.kicker}
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-text sm:text-2xl">
                    {copy.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-text-muted sm:text-base">
                    {copy.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
