import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  /** Light-mode screenshot path under /public */
  light: string;
  /** Dark-mode screenshot path; falls back to `light` when omitted */
  dark?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Renders both theme variants; globals.css shows the one matching
 * `data-theme` on <html>. Parent must be a positioned, sized box.
 */
export function AppScreenshot({
  light,
  dark,
  alt,
  className,
  sizes = "(max-width: 640px) 90vw, 420px",
  priority = false,
}: Props) {
  return (
    <span className={cn("relative block h-full w-full", className)}>
      <Image
        src={light}
        alt={dark ? `${alt} (light mode)` : alt}
        fill
        sizes={sizes}
        quality={90}
        priority={priority}
        className="app-shot app-shot-light"
      />
      {dark ? (
        <Image
          src={dark}
          alt={`${alt} (dark mode)`}
          fill
          sizes={sizes}
          quality={90}
          priority={priority}
          className="app-shot app-shot-dark"
        />
      ) : null}
    </span>
  );
}
