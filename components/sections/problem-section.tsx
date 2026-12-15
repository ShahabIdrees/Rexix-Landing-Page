"use client";

import { Heart, HelpCircle } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SnapCarousel } from "@/components/ui/snap-carousel";
import { Avatar, ProductPhoto, Stars } from "@/components/graphics/primitives";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ProblemSection() {
  const { dict } = useI18n();
  const p = dict.problem;
  const illustrations = [<FakeStars key="a" />, <PaidPost key="b" />, <ScatteredChats key="c" />];

  return (
    <section id="problem" className="relative scroll-mt-16 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 2xl:max-w-[min(92vw,104rem)]">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">{p.kicker}</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
            {p.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">{p.sub}</p>
        </Reveal>

        <div className="mt-10 sm:mt-14">
        <SnapCarousel desktopClassName="md:grid md:grid-cols-3 md:gap-5">
          {p.cards.map((card, i) => (
            <Reveal
              key={card.title}
              as="article"
              delay={i * 90}
              className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-bg-elevated"
            >
              <div className="relative flex h-48 items-center sm:h-56 justify-center overflow-hidden bg-bg-soft/60 px-6">
                {illustrations[i]}
              </div>
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-text">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </SnapCarousel>
        </div>

        <Reveal delay={120} className="mx-auto mt-12 max-w-3xl text-center sm:mt-16">
          <p className="font-[family-name:var(--font-display)] text-xl leading-snug font-bold text-text sm:text-3xl">
            {p.bridge}{" "}
            <span className="font-[family-name:var(--font-serif)] font-normal text-accent italic">
              {p.bridgeAccent}
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** A generic shop widget: perfect stars, a huge count, and nobody behind it. */
function FakeStars() {
  const { dict } = useI18n();
  return (
    <div className="relative w-full max-w-[250px]" dir="ltr">
      <div className="rounded-2xl border border-border bg-bg-card p-4 shadow-lg">
        <div className="flex gap-3">
          <span className="h-14 w-14 overflow-hidden rounded-xl">
            <ProductPhoto variant={0} />
          </span>
          <div className="flex-1 space-y-2 pt-1">
            <span className="block h-2.5 w-4/5 rounded-full bg-text/15" />
            <span className="block h-2.5 w-1/2 rounded-full bg-text/10" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Stars value={5} size={16} />
          <span className="text-sm font-bold text-text">4.9</span>
        </div>
        <p className="mt-1 text-xs text-text-muted">12,431 {dict.problem.fakeReviews}</p>
      </div>
      {[
        "top-[-14px] right-[-10px] rotate-12",
        "bottom-[-12px] left-[-14px] -rotate-12",
        "top-[42%] right-[-26px] rotate-6",
      ].map((pos) => (
        <span
          key={pos}
          className={cn(
            "absolute flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-elevated text-text-muted shadow",
            pos,
          )}
        >
          <HelpCircle size={18} />
        </span>
      ))}
    </div>
  );
}

/** An influencer post with the #ad tag doing all the talking. */
function PaidPost() {
  const { dict } = useI18n();
  return (
    <div className="w-full max-w-[230px] rotate-[-3deg] rounded-2xl border border-border bg-bg-card p-3 shadow-lg">
      <div className="flex items-center gap-2">
        <span className="h-7 w-7 rounded-full bg-gradient-to-br from-star via-accent to-secondary p-[2px]">
          <span className="block h-full w-full rounded-full bg-bg-card" />
        </span>
        <span className="h-2 w-16 rounded-full bg-text/15" />
        <span className="ms-auto rounded-full bg-star/20 px-2 py-0.5 text-[10px] font-bold text-star">
          {dict.problem.sponsored}
        </span>
      </div>
      <div className="mt-3 h-24 overflow-hidden rounded-xl">
        <ProductPhoto variant={1} />
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-accent">
        <Heart size={14} className="fill-accent" />
        <span className="text-[11px] font-semibold">48.2k</span>
      </div>
      <p className="mt-1 text-[11px] leading-snug text-text-muted">{dict.problem.paidPost}</p>
    </div>
  );
}

/** Opinions scattered across group chats, none of them conclusive. */
function ScatteredChats() {
  const { dict } = useI18n();
  const layout = [
    "top-[12%] left-[6%] -rotate-3",
    "top-[30%] right-[4%] rotate-2",
    "bottom-[26%] left-[2%] rotate-1",
    "bottom-[8%] right-[10%] -rotate-2",
  ];
  const tones = ["accent", "secondary", "star", "success"] as const;
  return (
    <div className="relative h-full w-full max-w-[280px]">
      {dict.problem.chats.map((text, i) => (
        <div
          key={text}
          className={cn(
            "absolute flex max-w-[180px] items-end gap-1.5",
            layout[i],
            i % 2 === 1 && "flex-row-reverse",
          )}
        >
          <Avatar initials={["S", "H", "N", "K"][i]} tone={tones[i]} className="h-6 w-6 text-[9px]" />
          <p
            className={cn(
              "rounded-2xl px-3 py-1.5 text-[11px] leading-snug shadow",
              i % 2 === 1 ? "bg-emerald-600 text-white" : "border border-border bg-bg-card text-text",
            )}
          >
            {text}
          </p>
        </div>
      ))}
    </div>
  );
}
