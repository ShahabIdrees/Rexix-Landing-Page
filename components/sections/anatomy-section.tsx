"use client";

import { useEffect, useState, type ReactNode } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, MessageCircle, Share2, ThumbsDown, ThumbsUp } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Avatar, ProductPhoto, Stars } from "@/components/graphics/primitives";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * "What is a vouch?" — one review card, taken apart. Each numbered part of
 * the card matches a callout; hovering either side highlights the pair.
 * On phones the side lists give way to a single explainer under the card
 * that you tap or step through, one part at a time.
 */
export function AnatomySection() {
  const { dict } = useI18n();
  const a = dict.anatomy;
  const [active, setActive] = useState<number | null>(null);
  const count = a.callouts.length;

  // Phones start on part 1 so the card and explainer are paired from the off
  useEffect(() => {
    if (window.matchMedia("(max-width: 1023px)").matches) setActive(0);
  }, []);

  const callout = (i: number) => (
    <li
      key={i}
      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
      className={cn(
        "flex gap-3 rounded-2xl border p-4 transition",
        active === i ? "border-accent/50 bg-accent-soft" : "border-transparent",
      )}
    >
      <Num n={i + 1} active={active === i} />
      <div>
        <h3 className="text-[15px] font-semibold text-text">{a.callouts[i].title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-text-muted">{a.callouts[i].body}</p>
      </div>
    </li>
  );

  return (
    <section id="anatomy" className="relative scroll-mt-16 overflow-hidden border-t border-border py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,71,87,0.10),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 2xl:max-w-[min(92vw,104rem)]">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">{a.kicker}</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
            {a.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">{a.sub}</p>
        </Reveal>

        <div className="mt-10 grid items-center gap-8 sm:mt-14 lg:grid-cols-[1fr_minmax(0,400px)_1fr]">
          <ul className="hidden space-y-2 lg:order-1 lg:block">{[0, 1, 2].map(callout)}</ul>

          <Reveal className="order-1 px-5 sm:px-8 lg:order-2 lg:px-0">
            <ReviewCard active={active} setActive={setActive} />
          </Reveal>

          <ul className="hidden space-y-2 lg:order-3 lg:block">{[3, 4, 5].map(callout)}</ul>

          {/* Phones: one explainer, stepped through or picked by tapping the card */}
          <div className="order-2 lg:hidden" aria-live="polite">
            <div className="rounded-2xl border border-accent/40 bg-accent-soft p-5">
              <div className="flex items-center gap-3">
                <Num n={(active ?? 0) + 1} active />
                <h3 className="font-semibold text-text">{a.callouts[active ?? 0].title}</h3>
              </div>
              <p className="mt-2 min-h-[3.5rem] text-sm leading-relaxed text-text-muted">
                {a.callouts[active ?? 0].body}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => setActive(((active ?? 0) - 1 + count) % count)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-text"
              >
                <ChevronLeft size={18} className="rtl:rotate-180" />
              </button>
              <div className="flex gap-1.5">
                {a.callouts.map((c, i) => (
                  <button
                    key={c.title}
                    type="button"
                    aria-label={c.title}
                    onClick={() => setActive(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      (active ?? 0) === i ? "w-6 bg-accent" : "w-1.5 bg-text/25",
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next"
                onClick={() => setActive(((active ?? 0) + 1) % count)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-text"
              >
                <ChevronRight size={18} className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Num({ n, active }: { n: number; active?: boolean }) {
  return (
    <span
      className={cn(
        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition",
        active ? "scale-110 bg-accent text-white" : "bg-text/10 text-text",
      )}
    >
      {n}
    </span>
  );
}

function Part({
  i,
  active,
  setActive,
  children,
  className,
}: {
  i: number;
  active: number | null;
  setActive: (n: number | null) => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
      onClick={() => setActive(i)}
      className={cn(
        "relative cursor-pointer rounded-xl transition lg:cursor-default",
        active === i && "ring-2 ring-accent ring-offset-4 ring-offset-bg-card",
        active !== null && active !== i && "opacity-45",
        className,
      )}
    >
      <span className="absolute top-0 -end-[34px] z-10">
        <Num n={i + 1} active={active === i} />
      </span>
      {children}
    </div>
  );
}

function ReviewCard({
  active,
  setActive,
}: {
  active: number | null;
  setActive: (n: number | null) => void;
}) {
  const { dict } = useI18n();
  const c = dict.anatomy.card;
  const p = { active, setActive };
  return (
    <article className="mx-auto w-full max-w-[400px] space-y-4 rounded-3xl border border-border bg-bg-card p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]">
      <Part i={0} {...p}>
        <div className="flex items-center gap-3">
          <Avatar initials="MY" tone="secondary" className="h-10 w-10" />
          <div className="min-w-0">
            <p className="flex items-center gap-1 text-sm font-semibold text-text">
              {c.name}
              <BadgeCheck size={15} className="text-accent" />
            </p>
            <p className="text-xs text-text-muted">{c.time}</p>
          </div>
        </div>
      </Part>

      <Part i={1} {...p}>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-accent/50 px-3 py-1 text-xs text-accent">{c.product}</span>
          <span className="rounded-full border border-secondary/50 px-3 py-1 text-xs text-secondary">{c.brand}</span>
        </div>
      </Part>

      <Part i={2} {...p}>
        <div className="flex items-center gap-2">
          <Stars value={4} size={16} />
          <span className="text-sm font-semibold text-text">4.0</span>
        </div>
        <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-text">{c.title}</h3>
        <p className="mt-1 text-[13px] leading-relaxed text-text-muted">{c.body}</p>
      </Part>

      <Part i={3} {...p}>
        <div className="grid grid-cols-3 gap-2">
          {([0, 1, 2] as const).map((v) => (
            <span key={v} className="aspect-square overflow-hidden rounded-xl" role="img" aria-label={c.photoAlt}>
              <ProductPhoto variant={v} />
            </span>
          ))}
        </div>
      </Part>

      <Part i={4} {...p}>
        <div className="flex items-center justify-between border-t border-border px-2 pt-3 text-xs text-text-muted" dir="ltr">
          <span className="flex items-center gap-1.5"><MessageCircle size={15} /> 6</span>
          <span className="flex items-center gap-1.5 text-accent"><ThumbsUp size={15} className="fill-accent/20" /> 24</span>
          <span className="flex items-center gap-1.5"><ThumbsDown size={15} /> 2</span>
          <Share2 size={15} />
        </div>
      </Part>

      <Part i={5} {...p}>
        <div className="flex items-start gap-2 rounded-xl bg-bg-soft p-3">
          <Avatar initials="AR" tone="accent" className="h-7 w-7 text-[10px]" />
          <div>
            <p className="text-xs font-semibold text-text">{c.commenter}</p>
            <p className="mt-0.5 text-xs text-text-muted">{c.comment}</p>
          </div>
        </div>
      </Part>
    </article>
  );
}
