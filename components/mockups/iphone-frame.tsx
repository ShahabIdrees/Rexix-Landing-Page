"use client";

import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  scale?: number;
};

/** CSS iPhone frame wrapping app UI mockups */
export function IPhoneFrame({ children, className, scale = 1 }: Props) {
  return (
    <div
      className={cn("relative", className)}
      style={{ transform: `scale(${scale})`, transformOrigin: "top center" }}
    >
      <div className="relative h-[min(520px,72vh)] w-[254px] rounded-[40px] bg-gradient-to-b from-zinc-600 via-zinc-900 to-black p-[9px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.08)] sm:h-[min(560px,74vh)] sm:w-[274px] sm:rounded-[42px] sm:p-[10px]">
        {/* Side buttons */}
        <div className="absolute top-[100px] -left-[2px] h-7 w-[3px] rounded-l-sm bg-zinc-600 sm:top-[110px] sm:h-8" />
        <div className="absolute top-[148px] -left-[2px] h-12 w-[3px] rounded-l-sm bg-zinc-600 sm:top-[160px] sm:h-14" />
        <div className="absolute top-[210px] -left-[2px] h-12 w-[3px] rounded-l-sm bg-zinc-600 sm:top-[230px] sm:h-14" />
        <div className="absolute top-[168px] -right-[2px] h-16 w-[3px] rounded-r-sm bg-zinc-600 sm:top-[180px] sm:h-20" />

        <div className="relative h-full w-full overflow-hidden rounded-[31px] bg-[#121212] sm:rounded-[32px]">
          {/* Dynamic Island */}
          <div className="absolute top-[9px] left-1/2 z-20 h-[24px] w-[88px] -translate-x-1/2 rounded-full bg-black sm:top-[10px] sm:h-[26px] sm:w-[96px]" />
          {/* Status bar spacer */}
          <div className="h-[40px] shrink-0 sm:h-[44px]" />
          <div className="h-[calc(100%-40px-20px)] overflow-hidden sm:h-[calc(100%-44px-22px)]">
            {children}
          </div>
          {/* Home indicator */}
          <div className="absolute bottom-[5px] left-1/2 h-[4px] w-[100px] -translate-x-1/2 rounded-full bg-white/40 sm:bottom-[6px] sm:w-[108px]" />
        </div>
      </div>
    </div>
  );
}
