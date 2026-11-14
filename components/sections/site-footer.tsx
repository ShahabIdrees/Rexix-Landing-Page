import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <Image
            src="/vouch-wordmark-dark.png"
            alt="Vouch"
            width={96}
            height={28}
            className="object-contain opacity-90"
          />
          <p className="mt-2 max-w-xs text-sm text-text-muted">
            Honest product reviews for people who hate guessing.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-text-muted">
          <a href="/#features" className="hover:text-text">
            Features
          </a>
          <a href="/#story" className="hover:text-text">
            Story
          </a>
          <a href="/#join" className="hover:text-text">
            Early access
          </a>
          <a href="/privacy" className="hover:text-text">
            Privacy
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-5 text-xs text-zinc-600 sm:px-8">
        © {new Date().getFullYear()} Vouch. All rights reserved.
      </p>
    </footer>
  );
}
