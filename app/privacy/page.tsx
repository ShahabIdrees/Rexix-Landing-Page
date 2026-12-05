import type { Metadata } from "next";
import { SiteNav } from "@/components/sections/site-nav";
import { SiteFooter } from "@/components/sections/site-footer";
import { PrivacyContent } from "@/components/privacy-content";

export const metadata: Metadata = {
  title: "Privacy Policy — Vouch",
  description:
    "How Vouch collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteNav />
      <main className="relative min-h-dvh overflow-hidden pt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-bg"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[20%] -left-[10%] h-[60%] w-[55%] rounded-full bg-accent/[0.07] blur-3xl"
        />

        <PrivacyContent />
      </main>
      <SiteFooter />
    </>
  );
}
