import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({
  value,
  size = 14,
  className,
}: {
  value: number;
  size?: number;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} dir="ltr">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={n <= value ? "fill-star text-star" : "text-text-muted/40"}
          strokeWidth={1.8}
        />
      ))}
    </span>
  );
}

export function Avatar({
  initials,
  tone = "accent",
  className,
}: {
  initials: string;
  tone?: "accent" | "secondary" | "star" | "success";
  className?: string;
}) {
  const bg = {
    accent: "bg-accent",
    secondary: "bg-secondary",
    star: "bg-star text-black",
    success: "bg-emerald-500",
  }[tone];
  return (
    <span
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white",
        bg,
        className,
      )}
    >
      {initials}
    </span>
  );
}

/**
 * Stylised "reviewer photo" — an illustrated product shot (earbuds case)
 * so the page never depends on stock photography.
 */
export function ProductPhoto({
  variant = 0,
  className,
}: {
  variant?: 0 | 1 | 2;
  className?: string;
}) {
  const bgs = [
    ["#2b2f45", "#151827"],
    ["#ffd5c2", "#f3a38b"],
    ["#d7f0e6", "#9ad1bb"],
  ][variant];
  return (
    <svg viewBox="0 0 120 120" className={cn("block h-full w-full", className)} aria-hidden>
      <defs>
        <linearGradient id={`pp-bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={bgs[0]} />
          <stop offset="1" stopColor={bgs[1]} />
        </linearGradient>
        <linearGradient id={`pp-case-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9dbe3" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill={`url(#pp-bg-${variant})`} />
      {variant === 0 && (
        <g>
          <ellipse cx="60" cy="92" rx="34" ry="6" fill="#000" opacity="0.25" />
          <rect x="28" y="40" width="64" height="50" rx="22" fill={`url(#pp-case-${variant})`} />
          <path d="M28 60h64" stroke="#b9bcc8" strokeWidth="1.5" />
          <circle cx="60" cy="72" r="2.5" fill="#2ed573" />
        </g>
      )}
      {variant === 1 && (
        <g>
          <ellipse cx="60" cy="96" rx="30" ry="5" fill="#000" opacity="0.15" />
          <path d="M44 36c10-6 22-2 22 10v18c0 6-4 10-10 10h-2c-5 0-8-4-8-9V52c-6-2-8-11-2-16Z" fill="#fff" />
          <rect x="49" y="70" width="9" height="26" rx="4.5" fill="#fff" />
          <circle cx="56" cy="48" r="5" fill="#2b2f45" opacity="0.8" />
        </g>
      )}
      {variant === 2 && (
        <g>
          <rect x="22" y="30" width="76" height="60" rx="8" fill="#fff" opacity="0.9" />
          <rect x="30" y="40" width="34" height="6" rx="3" fill="#9ad1bb" />
          <rect x="30" y="52" width="58" height="4" rx="2" fill="#cfd8d4" />
          <rect x="30" y="61" width="48" height="4" rx="2" fill="#cfd8d4" />
          <rect x="30" y="74" width="26" height="8" rx="4" fill="#ff4757" />
        </g>
      )}
    </svg>
  );
}
