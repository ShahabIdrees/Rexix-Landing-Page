"use client";

import { useEffect, useState } from "react";
import { VouchMark } from "@/components/brand/vouch-logo";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Phones only: once the hero's own button has scrolled away, keep one
 * "get early access" button in thumb reach — and step aside again when
 * the sign-up form itself is on screen.
 */
export function MobileCta() {
  const { dict } = useI18n();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const join = document.getElementById("join");
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      const atJoin = join ? join.getBoundingClientRect().top < window.innerHeight * 0.9 : false;
      setShow(pastHero && !atJoin);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-4 bottom-4 z-40 transition-all duration-300 md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <a
        href="#join"
        className="flex items-center justify-between gap-3 rounded-full border border-border bg-bg-elevated/90 py-2 ps-3 pe-2 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.35)] backdrop-blur-xl"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-text">
          <VouchMark className="h-6 w-6" />
          {dict.hero.privateBeta.split("·")[0].trim()}
        </span>
        <span className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white">
          {dict.nav.earlyAccess}
        </span>
      </a>
    </div>
  );
}
