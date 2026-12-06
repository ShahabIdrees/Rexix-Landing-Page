import { cn } from "@/lib/utils";

/**
 * Vouch mark: a speech bubble (a review) carrying a check (someone vouches
 * for it). Drawn in SVG so it stays crisp and follows the accent colour.
 */
export function VouchMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("h-7 w-7 shrink-0", className)}
    >
      <path
        d="M8 3h16a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-6.6l-5.2 4.6c-.8.7-2.2.1-2.2-1V24H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z"
        fill="var(--accent)"
      />
      <path
        d="m10.2 13.8 3.6 3.6 7.9-7.9"
        fill="none"
        stroke="#fff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VouchLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-2", className)}
      dir="ltr"
    >
      <VouchMark />
      <span className="font-[family-name:var(--font-display)] text-[1.35rem] leading-none font-extrabold tracking-tight text-text">
        Vouch
      </span>
    </span>
  );
}
