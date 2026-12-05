"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n";

export function SiteFooter() {
  const { dict } = useI18n();
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-6xl 2xl:max-w-[min(92vw,104rem)] flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <Image
            src="/vouch-wordmark-dark.png"
            alt="Vouch"
            width={96}
            height={28}
            className="object-contain opacity-90"
          />
          <p className="mt-2 max-w-xs text-sm text-text-muted">
            {dict.footer.tagline}
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-text-muted">
          <a href="/#features" className="hover:text-text">
            {dict.footer.features}
          </a>
          <a href="/#story" className="hover:text-text">
            {dict.footer.story}
          </a>
          <a href="/#join" className="hover:text-text">
            {dict.footer.earlyAccess}
          </a>
          <a href="/privacy" className="hover:text-text">
            {dict.footer.privacy}
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl 2xl:max-w-[min(92vw,104rem)] px-5 text-xs text-text-muted/60 sm:px-8">
        © {new Date().getFullYear()} Vouch. {dict.footer.rights}
      </p>
    </footer>
  );
}
