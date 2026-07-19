"use client";

import { useEffect, useState } from "react";
import { IPhoneFrame } from "@/components/mockups/iphone-frame";
import { HomeFeedScreen } from "@/components/mockups/home-feed-screen";
import { ReviewDetailScreen } from "@/components/mockups/review-detail-screen";
import { ProductScreen } from "@/components/mockups/product-screen";
import { cn } from "@/lib/utils";

const FRAMES = [
  { id: "feed", label: "Scroll the feed", Screen: HomeFeedScreen },
  { id: "review", label: "Read the truth", Screen: ReviewDetailScreen },
  { id: "product", label: "Decide with data", Screen: ProductScreen },
] as const;

/** Cluster of phones — center active, sides recessed; auto-rotates story */
export function PhoneStoryCluster({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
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
            ? "h-[min(62vh,480px)] w-full max-w-[400px]"
            : "h-[min(70vh,560px)] w-full max-w-[460px]",
        )}
        aria-label="Rexix app preview on iPhone"
      >
        {/* Ambient glow behind phones */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,71,87,0.28) 0%, rgba(255,71,87,0.08) 45%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        {FRAMES.map((frame, index) => {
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

          const Screen = frame.Screen;

          return (
            <button
              key={frame.id}
              type="button"
              aria-label={frame.label}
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
                    "drop-shadow-[0_30px_60px_rgba(255,71,87,0.25)]",
                )}
              >
                <IPhoneFrame>
                  <Screen />
                </IPhoneFrame>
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
                : "w-1.5 bg-white/25 hover:bg-white/45",
            )}
            aria-label={`Show ${frame.label}`}
          />
        ))}
      </div>
      <p
        key={FRAMES[active].id}
        className="animate-fade-up mt-3 text-center text-sm text-text-muted"
      >
        {FRAMES[active].label}
      </p>
    </div>
  );
}
