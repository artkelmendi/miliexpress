"use client";

import { useState } from "react";
import { cx } from "@/lib/utils";

/**
 * Newsletter signup — frontend only for now. It validates the email and shows
 * a success state; wiring it to a backend is the next step.
 */
export function Newsletter({
  variant = "panel",
  className,
}: {
  variant?: "panel" | "inline";
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setStatus(valid ? "ok" : "error");
  };

  const dark = variant === "panel";

  return (
    <section
      id="newsletter"
      className={cx(
        "scroll-mt-24 rounded-2xl px-6 py-8 sm:px-10 sm:py-10",
        dark ? "bg-ink text-paper" : "border border-line bg-paper-raised",
        className,
      )}
    >
      <div className={cx("mx-auto", variant === "panel" ? "max-w-2xl text-center" : "")}>
        <p
          className={cx(
            "font-sans text-xs font-bold uppercase tracking-kicker",
            dark ? "text-brand-soft" : "text-brand",
          )}
        >
          Buletini i mëngjesit
        </p>
        <h2
          className={cx(
            "mt-2 font-display text-2xl font-black tracking-tight sm:text-3xl",
            dark ? "text-paper" : "text-ink",
          )}
        >
          Lajmet që kanë rëndësi, çdo mëngjes në ora 7:00
        </h2>
        <p
          className={cx(
            "mt-3 font-serif text-base leading-relaxed",
            dark ? "text-paper/70" : "text-ink-soft",
          )}
        >
          Një përmbledhje e shkurtër dhe e besueshme e ditës — pa zhurmë, pa spam.
          Mund të çregjistroheni kurdo.
        </p>

        {status === "ok" ? (
          <p
            role="status"
            className={cx(
              "mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 font-sans text-sm font-semibold",
              dark ? "bg-paper/10 text-paper" : "bg-brand-wash text-brand-dark",
            )}
          >
            <CheckIcon className="h-5 w-5 text-brand-soft" />
            Faleminderit! Ju jeni regjistruar te buletini.
          </p>
        ) : (
          <form
            onSubmit={submit}
            noValidate
            className={cx(
              "mt-6 flex flex-col gap-3 sm:flex-row",
              variant === "panel" && "mx-auto max-w-md",
            )}
          >
            <div className="flex-1">
              <label htmlFor={`nl-${variant}`} className="sr-only">
                Adresa e email-it
              </label>
              <input
                id={`nl-${variant}`}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="email@shembull.com"
                aria-invalid={status === "error"}
                className={cx(
                  "h-12 w-full rounded-full px-5 font-sans text-sm outline-none transition",
                  dark
                    ? "bg-paper/10 text-paper placeholder:text-paper/50 focus:bg-paper/15 focus:ring-2 focus:ring-brand-soft"
                    : "border border-line bg-paper text-ink placeholder:text-ink-faint focus:border-brand focus:ring-2 focus:ring-brand/30",
                  status === "error" && "ring-2 ring-brand",
                )}
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-7 font-sans text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand/40"
            >
              Abonohu
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="mt-2 font-sans text-xs font-medium text-brand-soft">
            Ju lutemi shkruani një adresë email-i të vlefshme.
          </p>
        )}
      </div>
    </section>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
