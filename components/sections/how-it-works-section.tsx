"use client";

import { Reveal } from "@/components/ui/reveal";

const STEPS = [
  {
    n: "01",
    title: "Claim a seat",
    body: "Join early access — waitlist or beta. We open seats in small cohorts.",
  },
  {
    n: "02",
    title: "Share what you lived",
    body: "Post photo reviews of products you own, or follow the feed for what to buy next.",
  },
  {
    n: "03",
    title: "Decide with receipts",
    body: "Product pages roll up ratings, photos, and conversation — no more tab archaeology.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how" className="relative border-t border-white/5 py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(255,71,87,0.1),transparent_50%)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
            How it works
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Three beats from “maybe” to “done”
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal
              key={step.n}
              as="li"
              delay={i * 110}
              className="relative rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.04] to-transparent p-6"
            >
              <span className="font-[family-name:var(--font-display)] text-5xl font-extrabold text-accent/20">
                {step.n}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {step.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
