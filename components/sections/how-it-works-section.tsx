"use client";

import { AppScreenshot } from "@/components/mockups/app-screenshot";
import { Reveal } from "@/components/ui/reveal";
import { useI18n } from "@/lib/i18n";

const STEPS = [
  {
    n: "01",
    light: "/vouch-app-07-notifications-light.png",
    dark: "/vouch-app-07-notifications-dark.png",
  },
  {
    n: "02",
    light: "/vouch-app-06-write-a-review-light.png",
    dark: "/vouch-app-06-write-a-review-dark.png",
  },
  {
    n: "03",
    light: "/vouch-app-03-product-details-light.png",
    dark: "/vouch-app-03-product-details-dark.png",
  },
];

export function HowItWorksSection() {
  const { dict } = useI18n();
  return (
    <section id="how" className="relative border-t border-border py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(255,71,87,0.1),transparent_50%)]"
      />
      <div className="relative mx-auto max-w-6xl 2xl:max-w-[min(92vw,104rem)] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
            {dict.how.kicker}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
            {dict.how.title}
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => {
            const copy = dict.how.steps[i];
            return (
              <Reveal
                key={step.n}
                as="li"
                delay={i * 110}
                className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-bg-soft/40 to-transparent p-6"
              >
                <div className="mb-5 flex justify-center">
                  <div className="relative h-[285px] w-[140px]">
                    <AppScreenshot
                      light={step.light}
                      dark={step.dark}
                      alt={copy.alt}
                      sizes="140px"
                    />
                  </div>
                </div>
                <span className="font-[family-name:var(--font-display)] text-5xl font-extrabold text-accent/20">
                  {step.n}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-text">{copy.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {copy.body}
                </p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
