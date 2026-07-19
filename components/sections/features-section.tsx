"use client";

import { Camera, MessageCircle, Radio, Store } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const MOMENTS = [
  {
    icon: Camera,
    kicker: "Proof",
    title: "Photos or it didn’t happen",
    body: "Reviews carry the wear, the unboxing, the three-week reality — not just a number.",
  },
  {
    icon: Radio,
    kicker: "Feed",
    title: "Discovery without the ad tax",
    body: "Scroll experiences the way you’d scroll friends — then jump into brands and products.",
  },
  {
    icon: MessageCircle,
    kicker: "Signal",
    title: "The crowd sorts the noise",
    body: "Likes, dislikes, and replies surface takes worth your time.",
  },
  {
    icon: Store,
    kicker: "Brands",
    title: "Clarity instead of guesswork",
    body: "Aggregated sentiment on product pages — so teams fix what hurts, not what they assume.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative overflow-hidden border-t border-white/5 py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 h-72 w-72 translate-x-1/3 -translate-y-1/4 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
            Why Rexix
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built for the moment between curiosity and checkout
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {MOMENTS.map((m, i) => (
            <Reveal
              key={m.title}
              delay={i * 90}
              as="article"
              className="group relative bg-bg-elevated p-7 transition hover:bg-[#16161c] sm:p-8"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent transition duration-500 group-hover:scale-110">
                  <m.icon size={18} />
                </span>
                <span className="text-[11px] font-semibold tracking-[0.16em] text-white/40 uppercase">
                  {m.kicker}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                {m.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {m.body}
              </p>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent to-transparent transition duration-500 group-hover:scale-x-100"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
