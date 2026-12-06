"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Phones get a swipeable row (one card in view, the next peeking in);
 * from `md` up the same children fall back to whatever layout
 * `desktopClassName` sets, usually a grid.
 */
export function SnapCarousel({
  children,
  desktopClassName,
  itemClassName,
}: {
  children: ReactNode;
  desktopClassName: string;
  itemClassName?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const items = Children.toArray(children);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const first = el.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.offsetWidth + 16;
      // scrollLeft is negative in RTL; the distance travelled is what counts
      setIndex(Math.min(items.length - 1, Math.round(Math.abs(el.scrollLeft) / step)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [items.length]);

  const goTo = (i: number) => {
    const el = ref.current;
    const target = el?.children[i] as HTMLElement | undefined;
    target?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <div>
      <div
        ref={ref}
        className={cn(
          "no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8",
          "md:mx-0 md:overflow-visible md:px-0 md:pb-0",
          desktopClassName,
        )}
      >
        {items.map((child, i) => (
          <div key={i} className={cn("w-[84%] shrink-0 snap-center md:w-auto", itemClassName)}>
            {child}
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2 md:hidden">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1} / ${items.length}`}
            onClick={() => goTo(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === index ? "w-6 bg-accent" : "w-1.5 bg-text/25",
            )}
          />
        ))}
      </div>
    </div>
  );
}
