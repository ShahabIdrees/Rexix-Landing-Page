"use client";

import { FormEvent, useMemo, useState } from "react";
import { Bell, Rocket } from "lucide-react";
import { joinWaitlist, submitBetaRequest, type InterestType } from "@/lib/api";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type AccessPath = "notify" | "beta";

const PATHS: {
  id: AccessPath;
  icon: typeof Bell;
  title: string;
  blurb: string;
}[] = [
  {
    id: "notify",
    icon: Bell,
    title: "Notify me",
    blurb: "Join the waitlist. We’ll email you when a seat opens.",
  },
  {
    id: "beta",
    icon: Rocket,
    title: "Apply for beta",
    blurb: "Want in sooner? Tell us a bit more and we’ll review your request.",
  },
];

export function JoinSection() {
  const [path, setPath] = useState<AccessPath>("notify");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [note, setNote] = useState("");
  const [interest, setInterest] = useState<InterestType>("consumer");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");

  const submitLabel = useMemo(() => {
    if (status === "loading") {
      return path === "notify" ? "Joining…" : "Submitting…";
    }
    return path === "notify" ? "Join waitlist" : "Submit beta request";
  }, [path, status]);

  function resetForm() {
    setEmail("");
    setFullName("");
    setCompany("");
    setNote("");
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      if (path === "notify") {
        await joinWaitlist({
          email,
          full_name: fullName || undefined,
          interest,
        });
        setFeedback("You're on the waitlist. We'll email you when a spot opens.");
      } else {
        if (!fullName.trim()) {
          throw new Error("Please add your name for a beta request.");
        }
        await submitBetaRequest({
          email,
          full_name: fullName.trim(),
          company: company || undefined,
          message: note || undefined,
          interest,
        });
        setFeedback("Beta request received. We'll review and get back to you.");
      }
      setStatus("success");
      resetForm();
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <section
      id="join"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/5 py-20 sm:py-28"
    >
      {/* Legacy anchors still used in older links */}
      <span id="waitlist" className="absolute -top-20" aria-hidden />
      <span id="beta" className="absolute -top-20" aria-hidden />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(255,71,87,0.12),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
            Early access
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Pick how you want in
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-text-muted">
            One place to join — choose a quick notify, or apply for hands-on beta.
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <div
            role="tablist"
            aria-label="Access path"
            className="grid gap-3 sm:grid-cols-2"
          >
            {PATHS.map((item) => {
              const selected = path === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setPath(item.id);
                    setStatus("idle");
                    setFeedback("");
                  }}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition sm:p-5",
                    selected
                      ? "border-accent/60 bg-accent/[0.1] shadow-[0_0_0_1px_rgba(255,71,87,0.25)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                        selected
                          ? "bg-accent text-white"
                          : "bg-white/5 text-white/50",
                      )}
                    >
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-text-muted sm:text-[13px]">
                        {item.blurb}
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={140} className="mt-6">
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-white/10 bg-bg-elevated/90 p-6 backdrop-blur sm:p-8"
          >
            <p className="mb-5 text-sm text-text-muted">
              {path === "notify" ? (
                <>
                  <span className="font-medium text-white/80">Notify me</span>
                  {" — "}email is enough. Name is optional.
                </>
              ) : (
                <>
                  <span className="font-medium text-white/80">Beta application</span>
                  {" — "}we review these in small cohorts.
                </>
              )}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-text-muted sm:col-span-2 sm:col-start-1">
                Email
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-bg-soft px-4 py-3 text-text outline-none ring-accent/40 placeholder:text-zinc-500 focus:ring-2"
                />
              </label>

              <label className="block text-sm text-text-muted sm:col-span-2">
                {path === "beta" ? (
                  <>Full name</>
                ) : (
                  <>
                    Name <span className="text-zinc-600">(optional)</span>
                  </>
                )}
                <input
                  required={path === "beta"}
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-bg-soft px-4 py-3 text-text outline-none ring-accent/40 placeholder:text-zinc-500 focus:ring-2"
                />
              </label>
            </div>

            <fieldset className="mt-4">
              <legend className="text-sm text-text-muted">I&apos;m joining as</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {(
                  [
                    ["consumer", "Shopper"],
                    ["brand", "Brand"],
                    ["both", "Both"],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setInterest(value)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-sm transition",
                      interest === value
                        ? "bg-accent text-white"
                        : "border border-white/10 bg-white/5 text-text-muted hover:text-text",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>

            {path === "beta" ? (
              <div className="animate-fade-up mt-4 space-y-4">
                <label className="block text-sm text-text-muted">
                  Company <span className="text-zinc-600">(optional)</span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Co"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-bg-soft px-4 py-3 text-text outline-none ring-accent/40 placeholder:text-zinc-500 focus:ring-2"
                  />
                </label>
                <label className="block text-sm text-text-muted">
                  Why Rexix? <span className="text-zinc-600">(optional)</span>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    placeholder="What would you use Rexix for?"
                    className="mt-1.5 w-full resize-y rounded-xl border border-white/10 bg-bg-soft px-4 py-3 text-text outline-none ring-accent/40 placeholder:text-zinc-500 focus:ring-2"
                  />
                </label>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-6 w-full rounded-full bg-accent py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(255,71,87,0.3)] transition hover:brightness-110 disabled:opacity-60"
            >
              {submitLabel}
            </button>

            {feedback ? (
              <p
                className={cn(
                  "mt-3 text-center text-sm",
                  status === "success" ? "text-emerald-400" : "text-accent",
                )}
                role="status"
              >
                {feedback}
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
