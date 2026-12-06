"use client";

import { Moon, Sun } from "lucide-react";
import { AppScreenshot } from "@/components/mockups/app-screenshot";
import { Reveal } from "@/components/ui/reveal";
import { SnapCarousel } from "@/components/ui/snap-carousel";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SHOTS = [
  "/vouch-app-01-home-feed",
  "/vouch-app-02-explore",
  "/vouch-app-05-review-comments",
  "/vouch-app-09-user-profile-posts",
];

export function FeaturesSection() {
  const { dict } = useI18n();
  const f = dict.features;
  const phoneItems = f.items.slice(0, SHOTS.length);
  const artItems = f.items.slice(SHOTS.length);

  return (
    <section id="features" className="relative scroll-mt-16 overflow-hidden border-t border-border py-20 sm:py-28">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 2xl:max-w-[min(92vw,104rem)]">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">{f.kicker}</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
            {f.title}
          </h2>
        </Reveal>

        {/* Each app feature gets the whole phone, frame included, beside its copy */}
        <div className="mt-10 sm:mt-14">
        <SnapCarousel desktopClassName="md:grid md:grid-cols-2 md:gap-5">
          {phoneItems.map((item, i) => (
            <Reveal
              key={item.title}
              as="article"
              delay={(i % 2) * 90}
              className="group flex h-full flex-col items-center gap-5 overflow-hidden rounded-3xl border border-border bg-bg-elevated p-6 transition hover:border-text/20 sm:p-8 xl:flex-row xl:items-center xl:gap-8"
            >
              <div className="relative shrink-0">
                <div
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-1/2 h-3/4 w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
                />
                <div className="relative h-[380px] w-[187px] transition sm:h-[440px] sm:w-[216px] duration-700 group-hover:-translate-y-1.5">
                  <AppScreenshot
                    light={`${SHOTS[i]}-light.png`}
                    dark={`${SHOTS[i]}-dark.png`}
                    alt={"alt" in item ? (item.alt as string) : item.title}
                    sizes="220px"
                  />
                </div>
              </div>
              <div className="text-center xl:text-start">
                <span className="font-[family-name:var(--font-display)] text-sm font-bold text-accent">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </SnapCarousel>
        </div>

        <div className="mt-8 grid gap-4 md:mt-5 md:grid-cols-2 md:gap-5">
          {artItems.map((item, i) => (
            <Reveal
              key={item.title}
              as="article"
              delay={i * 90}
              className="flex flex-col overflow-hidden rounded-3xl border border-border bg-bg-elevated transition hover:border-text/20 sm:flex-row"
            >
              <div className="relative h-40 shrink-0 bg-gradient-to-b from-bg-soft to-bg-elevated sm:h-auto sm:min-h-56 sm:w-1/2">
                {i === 0 ? <BilingualArt en={f.bilingual.en} ur={f.bilingual.ur} /> : <ThemeArt />}
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-6">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-text">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BilingualArt({ en, ur }: { en: string; ur: string }) {
  return (
    <div className="flex h-full flex-col justify-center gap-4 px-8" dir="ltr">
      <div className="max-w-[80%] self-start rounded-2xl rounded-bl-sm border border-border bg-bg-card px-4 py-3 shadow-sm">
        <span className="text-[10px] font-bold tracking-widest text-accent">EN</span>
        <p className="mt-0.5 text-sm font-medium text-text">{en}</p>
      </div>
      <div className="max-w-[80%] self-end rounded-2xl rounded-br-sm bg-accent px-4 py-3 text-end text-white shadow-sm" dir="rtl">
        <span className="text-[10px] font-bold text-white/80">اردو</span>
        <p className="mt-0.5 text-base font-medium" lang="ur">{ur}</p>
      </div>
    </div>
  );
}

function ThemeArt() {
  const card = (dark: boolean) => (
    <div
      className={cn(
        "w-[46%] rounded-2xl border p-3 shadow-lg",
        dark ? "border-white/10 bg-[#16161a]" : "border-black/5 bg-white",
      )}
    >
      <div className="flex items-center gap-2">
        <span className="h-6 w-6 rounded-full bg-secondary" />
        <span className={cn("h-2 w-14 rounded-full", dark ? "bg-white/25" : "bg-black/15")} />
      </div>
      <div className="mt-3 h-16 rounded-lg bg-gradient-to-br from-accent/70 to-secondary/70" />
      <span className={cn("mt-3 block h-2 w-4/5 rounded-full", dark ? "bg-white/20" : "bg-black/10")} />
      <span className={cn("mt-1.5 block h-2 w-1/2 rounded-full", dark ? "bg-white/15" : "bg-black/10")} />
    </div>
  );
  return (
    <div className="relative flex h-full items-center justify-center gap-3 px-6" dir="ltr">
      {card(false)}
      {card(true)}
      <span className="absolute top-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-bg-card p-1 shadow">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-star/20 text-star"><Sun size={14} /></span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary/20 text-secondary"><Moon size={14} /></span>
      </span>
    </div>
  );
}
