import { cn } from "@/lib/utils";

/**
 * Vouch mark: the speech-bubble icon, in light/dark variants swapped via
 * `data-theme` on <html> (see .logo-light/.logo-dark in globals.css).
 */
export function VouchMark({ className }: { className?: string }) {
  const cls = cn("h-7 w-7 shrink-0 object-contain", className);
  return (
    <span className="inline-flex items-center" dir="ltr">
      <img src="/vouch-mark-light.png" alt="Vouch" className={cn(cls, "logo-light")} />
      <img src="/vouch-mark-dark.png" alt="Vouch" className={cn(cls, "logo-dark")} />
    </span>
  );
}

/** Full logo lockup (mark + wordmark) with theme-aware variants. */
export function VouchLogo({ className }: { className?: string }) {
  const cls = cn("h-11 w-auto object-contain", className);
  return (
    <span className="inline-flex items-center" dir="ltr">
      <img
        src="/vouch-logo-full-light.png"
        alt="Vouch"
        className={cn(cls, "logo-light")}
      />
      <img
        src="/vouch-logo-full-dark.png"
        alt="Vouch"
        className={cn(cls, "logo-dark")}
      />
    </span>
  );
}
