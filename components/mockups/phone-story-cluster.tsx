"use client";

import { useEffect, useState } from "react";
import { AppScreenshot } from "@/components/mockups/app-screenshot";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const FRAMES = [
  {
    id: "feed",
    light: "/vouch-app-01-home-feed-light.png",
    dark: "/vouch-app-01-home-feed-dark.png",
  },
  {
    id: "comments",
    light: "/vouch-app-05-review-comments-light.png",
    dark: "/vouch-app-05-review-comments-dark.png",
  },
  {
    id: "product",
    light: "/vouch-app-03-product-details-light.png",
    dark: "/vouch-app-03-product-details-dark.png",
  },
] as const;

/** Cluster of phones — center active, sides recessed; auto-rotates story */
export function PhoneStoryCluster({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const { dict } = useI18n();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % FRAMES.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={cn("relative", className)}>
      <div
          className={cn(
          "relative mx-auto flex items-end justify-center",
          compact
            ? "h-[min(64vh,540px)] w-full max-w-[440px]"
            : "h-[min(76vh,660px)] w-full max-w-[500px]",
        )}
        aria-label={dict.cluster.aria}
      >
        {/* Ambient glow behind phones */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(254,71,87,0.28) 0%, rgba(254,71,87,0.08) 45%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        {FRAMES.map((frame, index) => {
          const text = dict.cluster.frames[index];
          const offset = index - active;
          // wrap offsets into -1, 0, 1 for 3 items
          let slot = offset;
          if (slot > 1) slot -= FRAMES.length;
          if (slot < -1) slot += FRAMES.length;

          const isCenter = slot === 0;
          const translateX =
            slot === -1 ? "-58%" : slot === 1 ? "58%" : "0%";
          const rotate = slot === -1 ? "-8deg" : slot === 1 ? "8deg" : "0deg";
          const scale = isCenter ? 1 : 0.78;
          const z = isCenter ? 30 : 10 - Math.abs(slot);
          const opacity = isCenter ? 1 : 0.55;

          return (
            <button
              key={frame.id}
              type="button"
              aria-label={text.label}
              aria-pressed={isCenter}
              onClick={() => setActive(index)}
              className="absolute bottom-0 left-1/2 origin-bottom transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(-50%) translateX(${translateX}) rotate(${rotate}) scale(${scale})`,
                zIndex: z,
                opacity,
              }}
            >
              <div
                className={cn(
                  "transition-shadow duration-700",
                  isCenter &&
                    "drop-shadow-[0_30px_60px_rgba(254,71,87,0.25)]",
                )}
              >
                <div className="relative h-[min(470px,60vh)] w-[231px] sm:h-[min(560px,72vh)] sm:w-[275px] lg:h-[min(600px,78vh)] lg:w-[295px]">
                  <AppScreenshot
                    light={frame.light}
                    dark={frame.dark}
                    alt={text.alt}
                    sizes="(max-width: 640px) 235px, (max-width: 1024px) 280px, 300px"
                    priority={index === 0}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {FRAMES.map((frame, index) => (
          <button
            key={frame.id}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-500",
              index === active
                ? "w-8 bg-accent"
                : "w-1.5 bg-text/25 hover:bg-text/45",
            )}
            aria-label={`${dict.cluster.show} ${dict.cluster.frames[index].label}`}
          />
        ))}
      </div>
      <p
        key={FRAMES[active].id}
        className="animate-fade-up mt-3 text-center text-sm text-text-muted"
      >
        {dict.cluster.frames[active].label}
      </p>
    </div>
  );
}
