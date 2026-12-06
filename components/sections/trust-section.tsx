"use client";

import { useState } from "react";
import { Lock, Megaphone, MailCheck, Plus, ShieldAlert } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const ICONS = [MailCheck, Megaphone, ShieldAlert, Lock];

export function PrinciplesSection() {
  const { dict } = useI18n();
  const p = dict.principles;
  return (
    <section className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 2xl:max-w-[min(92vw,104rem)]">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">{p.kicker}</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
            {p.title}
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:mt-14 lg:grid-cols-4">
          {p.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={item.title} delay={i * 80} className="bg-bg-elevated p-4 sm:p-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent sm:h-11 sm:w-11 sm:rounded-2xl">
                  <Icon size={18} />
                </span>
                <h3 className="mt-3 text-sm leading-snug font-semibold text-text sm:mt-5 sm:text-base">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted sm:text-sm">
                  {item.body}
                  {i === 3 ? (
                    <>
                      {" "}
                      <a href="/privacy" aria-label={dict.footer.privacy} className="text-accent underline-offset-2 hover:underline">→</a>
                    </>
                  ) : null}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const { dict } = useI18n();
  const f = dict.faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative scroll-mt-16 border-t border-border py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] 2xl:max-w-[min(92vw,104rem)]">
        <Reveal>
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">{f.kicker}</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
            {f.title}
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <ul className="divide-y divide-border border-y border-border">
            {f.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-start"
                  >
                    <span className="font-semibold text-text">{item.q}</span>
                    <Plus
                      size={18}
                      className={cn("shrink-0 text-text-muted transition duration-300", isOpen && "rotate-45 text-accent")}
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300",
                      isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <p className="overflow-hidden text-sm leading-relaxed text-text-muted">{item.a}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
