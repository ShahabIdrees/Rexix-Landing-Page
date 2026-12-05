"use client";

import { FormEvent, useMemo, useState } from "react";
import { Bell, Rocket } from "lucide-react";
import { joinWaitlist, submitBetaRequest, type InterestType } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type AccessPath = "notify" | "beta";

const PATHS: { id: AccessPath; icon: typeof Bell }[] = [
  { id: "notify", icon: Bell },
  { id: "beta", icon: Rocket },
];

const INTERESTS: InterestType[] = ["consumer", "brand", "both"];

export function JoinSection() {
  const { dict } = useI18n();
  const j = dict.join;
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
      return path === "notify" ? j.submittingNotify : j.submittingBeta;
    }
    return path === "notify" ? j.submitNotify : j.submitBeta;
  }, [path, status, j]);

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
        setFeedback(j.successNotify);
      } else {
        if (!fullName.trim()) {
          throw new Error(j.errorName);
        }
        await submitBetaRequest({
          email,
          full_name: fullName.trim(),
          company: company || undefined,
          message: note || undefined,
          interest,
        });
        setFeedback(j.successBeta);
      }
      setStatus("success");
      resetForm();
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : j.errorGeneric);
    }
  }

  return (
    <section
      id="join"
      className="relative scroll-mt-20 overflow-hidden border-t border-border bg-bg-soft py-16 sm:py-20"
    >
      {/* Legacy anchors still used in older links */}
      <span id="waitlist" className="absolute -top-20" aria-hidden />
      <span id="beta" className="absolute -top-20" aria-hidden />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(255,71,87,0.12),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-3xl px-5 2xl:max-w-4xl sm:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
            {j.kicker}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-text sm:text-4xl 2xl:text-5xl">
            {j.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-text-muted">
            {j.sub}
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <div
            role="tablist"
            aria-label={j.tablistLabel}
            className="grid gap-3 sm:grid-cols-2"
          >
            {PATHS.map((item) => {
              const selected = path === item.id;
              const copy = j.paths[item.id];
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
                    "rounded-2xl border p-4 text-start transition sm:p-5",
                    selected
                      ? "border-accent/60 bg-accent/[0.1] shadow-[0_0_0_1px_rgba(255,71,87,0.25)]"
                      : "border-border bg-bg-soft hover:border-text/30",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                        selected
                          ? "bg-accent text-white"
                          : "bg-bg-soft text-text-muted",
                      )}
                    >
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-text">
                        {copy.title}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-text-muted sm:text-[13px]">
                        {copy.blurb}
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
            className="rounded-2xl border border-border bg-bg-elevated/90 p-6 backdrop-blur sm:p-8"
          >
            <p className="mb-5 text-sm text-text-muted">
              <span className="font-medium text-text">
                {path === "notify" ? j.formLeadNotifyTitle : j.formLeadBetaTitle}
              </span>
              {" — "}
              {path === "notify" ? j.formLeadNotify : j.formLeadBeta}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-text-muted sm:col-span-2 sm:col-start-1">
                {j.email}
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg-soft px-4 py-3 text-text outline-none ring-accent/40 placeholder:text-zinc-500 focus:ring-2"
                />
              </label>

              <label className="block text-sm text-text-muted sm:col-span-2">
                {path === "beta" ? j.fullName : `${j.nameOptional} ${j.optional}`}
                <input
                  required={path === "beta"}
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg-soft px-4 py-3 text-text outline-none ring-accent/40 placeholder:text-zinc-500 focus:ring-2"
                />
              </label>
            </div>

            <fieldset className="mt-4">
              <legend className="text-sm text-text-muted">{j.joiningAs}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {INTERESTS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setInterest(value)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-sm transition",
                      interest === value
                        ? "bg-accent text-white"
                        : "border border-border bg-bg-soft text-text-muted hover:text-text",
                    )}
                  >
                    {j.interests[value]}
                  </button>
                ))}
              </div>
            </fieldset>

            {path === "beta" ? (
              <div className="animate-fade-up mt-4 space-y-4">
                <label className="block text-sm text-text-muted">
                  {j.company} <span className="text-zinc-600">{j.optional}</span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Co"
                    className="mt-1.5 w-full rounded-xl border border-border bg-bg-soft px-4 py-3 text-text outline-none ring-accent/40 placeholder:text-zinc-500 focus:ring-2"
                  />
                </label>
                <label className="block text-sm text-text-muted">
                  {j.whyVouch} <span className="text-zinc-600">{j.optional}</span>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    placeholder={j.notePlaceholder}
                    className="mt-1.5 w-full resize-y rounded-xl border border-border bg-bg-soft px-4 py-3 text-text outline-none ring-accent/40 placeholder:text-zinc-500 focus:ring-2"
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
