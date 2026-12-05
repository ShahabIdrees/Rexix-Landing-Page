"use client";

import { BadgeCheck, BellRing, FilePenLine } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useI18n } from "@/lib/i18n";

const STEPS = [
  { n: "01", icon: BellRing },
  { n: "02", icon: FilePenLine },
  { n: "03", icon: BadgeCheck },
];

export function HowItWorksSection() {
  const { dict } = useI18n();
  return (
    <section id="how" className="relative border-t border-border py-16 sm:py-20">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 2xl:max-w-[min(92vw,104rem)]">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
            {dict.how.kicker}
          </p>
          <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
            {dict.how.title}
          </h2>
        </Reveal>

        <ol className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-3 md:gap-5">
          {STEPS.map((step, i) => {
            const copy = dict.how.steps[i];
            return (
              <Reveal
                key={step.n}
                as="li"
                delay={i * 90}
                className="flex flex-col rounded-2xl border border-border bg-bg-elevated p-5 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-accent">{step.n}</span>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <step.icon size={20} aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-7">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-text sm:text-xl">
                    {copy.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {copy.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
