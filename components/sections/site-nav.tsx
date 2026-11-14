"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/5 bg-bg/80 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="/#top" className="flex items-center gap-2">
          <Image
            src="/vouch-wordmark-dark.png"
            alt="Vouch"
            width={112}
            height={32}
            priority
            className="object-contain"
          />
        </a>

        <nav className="hidden items-center gap-8 text-sm text-text-muted md:flex">
          <a href="/#story" className="transition hover:text-text">
            Story
          </a>
          <a href="/#features" className="transition hover:text-text">
            Features
          </a>
          <a href="/#how" className="transition hover:text-text">
            How it works
          </a>
          <a href="/#join" className="transition hover:text-text">
            Join
          </a>
        </nav>

        <a
          href="/#join"
          className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,71,87,0.35)] transition hover:brightness-110"
        >
          Get early access
        </a>
      </div>
    </header>
  );
}
