"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { trackEvent } from "@/lib/analytics";
import {
  type Currency,
  defaultSelection,
  designOptions,
  estimate,
  featuresFor,
  formatRange,
  platformOptions,
  projectTypes,
  type Selection,
  sizeOptions,
  urgencyOptions,
} from "@/lib/cost-calculator";
import { routes } from "@/lib/site";

const fieldClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[var(--primary)] focus:ring-4 focus:ring-sky-100";

type OptionCardProps = {
  type: "radio" | "checkbox";
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  hint?: string;
};

function OptionCard({ type, name, checked, onChange, label, hint }: OptionCardProps) {
  return (
    <label className="block cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="flex h-full items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 peer-checked:border-[var(--primary)] peer-checked:bg-sky-50 peer-checked:shadow-[0_0_0_1px_var(--primary)] peer-focus-visible:ring-4 peer-focus-visible:ring-sky-100">
        <span
          aria-hidden="true"
          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center border ${
            type === "radio" ? "rounded-full" : "rounded-md"
          } ${checked ? "border-[var(--primary)] bg-[var(--primary)] text-white" : "border-slate-300 bg-white"}`}
        >
          {checked ? <CheckIcon className="h-3.5 w-3.5" /> : null}
        </span>
        <span>
          <span className="block text-sm font-semibold text-[var(--navy)]">{label}</span>
          {hint ? <span className="mt-0.5 block text-xs leading-5 text-slate-500">{hint}</span> : null}
        </span>
      </span>
    </label>
  );
}

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white">{number}</span>
        <h2 className="text-lg font-bold text-[var(--navy)]">{title}</h2>
      </div>
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

export function CostCalculator() {
  const router = useRouter();
  const [selection, setSelection] = useState<Selection>(defaultSelection);
  const [currency, setCurrency] = useState<Currency>("INR");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showMobileBar, setShowMobileBar] = useState(true);
  const usedRef = useRef(false);
  const estimateRef = useRef<HTMLElement>(null);

  // On phones the full estimate sits below the questions: show the compact bar only until it scrolls into view.
  useEffect(() => {
    const target = estimateRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowMobileBar(!entry.isIntersecting && entry.boundingClientRect.top > 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Visitors outside India see USD by default; they can switch at any time.
  useEffect(() => {
    try {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (zone && zone !== "Asia/Kolkata" && zone !== "Asia/Calcutta") setCurrency("USD");
    } catch {
      // Keep INR when the time zone is unavailable.
    }
  }, []);

  const type = projectTypes.find((item) => item.id === selection.type) ?? projectTypes[0];
  const availableFeatures = featuresFor(selection.type);
  const result = useMemo(() => estimate(selection), [selection]);
  const costLabel = formatRange(result.cost, currency);
  const weeksLabel = `${result.weeks[0]}–${result.weeks[1]} weeks`;

  function update(patch: Partial<Selection>) {
    if (!usedRef.current) {
      usedRef.current = true;
      trackEvent("calculator_start");
    }
    setSelection((current) => {
      const next = { ...current, ...patch };
      // Drop features that don't apply to a newly chosen project type.
      const allowed = new Set(featuresFor(next.type).map((feature) => feature.id));
      next.features = next.features.filter((id) => allowed.has(id));
      return next;
    });
  }

  function toggleFeature(id: string) {
    update({
      features: selection.features.includes(id) ? selection.features.filter((item) => item !== id) : [...selection.features, id],
    });
  }

  function summary() {
    const pick = <T extends { id: string; label: string }>(list: readonly T[], id: string) => list.find((item) => item.id === id)?.label ?? id;
    const chosenFeatures = availableFeatures.filter((feature) => selection.features.includes(feature.id)).map((feature) => feature.label);
    return [
      `Project type: ${type.label}`,
      `Size: ${pick(sizeOptions, selection.size)} (${type.sizes[selection.size]})`,
      selection.type === "mobile" ? `Platforms: ${pick(platformOptions, selection.platform)}` : null,
      `Features: ${chosenFeatures.length ? chosenFeatures.join(", ") : "None selected"}`,
      `Design: ${pick(designOptions, selection.design)}`,
      `Timeline: ${pick(urgencyOptions, selection.urgency)}`,
      `Estimate shown: ${costLabel}, ${weeksLabel}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const value = (key: string) => String(formData.get(key) ?? "").trim();
    const notes = value("notes");

    try {
      const res = await fetch("/api/contact-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: value("fullName"),
          email: value("email"),
          phone: value("phone"),
          subject: "Cost calculator estimate",
          service: type.label,
          budget: costLabel,
          timeline: weeksLabel,
          message: `${summary()}${notes ? `\n\nNotes from the visitor:\n${notes}` : ""}`,
        }),
      });
      if (res.ok) {
        trackEvent("generate_lead", { form: "cost_calculator", service: type.label, budget: costLabel, currency });
        router.push(routes.thankYou);
        return;
      }
      const { error: message } = await res.json().catch(() => ({}));
      setError(message ?? "Submission failed. Please try again.");
    } catch {
      setError("Couldn't send your request. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
      <div className="space-y-5">
        <Step number={1} title="What do you want to build?">
          <div className="grid gap-3 sm:grid-cols-2">
            {projectTypes.map((item) => (
              <OptionCard
                key={item.id}
                type="radio"
                name="type"
                checked={selection.type === item.id}
                onChange={() => update({ type: item.id })}
                label={item.label}
                hint={item.hint}
              />
            ))}
          </div>
        </Step>

        <Step number={2} title="How big is it?">
          <div className="grid gap-3 sm:grid-cols-3">
            {sizeOptions.map((item) => (
              <OptionCard
                key={item.id}
                type="radio"
                name="size"
                checked={selection.size === item.id}
                onChange={() => update({ size: item.id })}
                label={item.label}
                hint={type.sizes[item.id]}
              />
            ))}
          </div>
        </Step>

        {selection.type === "mobile" ? (
          <Step number={3} title="Which platforms?">
            <div className="grid gap-3 sm:grid-cols-3">
              {platformOptions.map((item) => (
                <OptionCard
                  key={item.id}
                  type="radio"
                  name="platform"
                  checked={selection.platform === item.id}
                  onChange={() => update({ platform: item.id })}
                  label={item.label}
                  hint={item.hint}
                />
              ))}
            </div>
          </Step>
        ) : null}

        <Step number={selection.type === "mobile" ? 4 : 3} title="Which features do you need?">
          <div className="grid gap-3 sm:grid-cols-2">
            {availableFeatures.map((feature) => (
              <OptionCard
                key={feature.id}
                type="checkbox"
                name="features"
                checked={selection.features.includes(feature.id)}
                onChange={() => toggleFeature(feature.id)}
                label={feature.label}
                hint={feature.hint}
              />
            ))}
          </div>
        </Step>

        <Step number={selection.type === "mobile" ? 5 : 4} title="What level of design?">
          <div className="grid gap-3 sm:grid-cols-3">
            {designOptions.map((item) => (
              <OptionCard
                key={item.id}
                type="radio"
                name="design"
                checked={selection.design === item.id}
                onChange={() => update({ design: item.id })}
                label={item.label}
                hint={item.hint}
              />
            ))}
          </div>
        </Step>

        <Step number={selection.type === "mobile" ? 6 : 5} title="When do you need it?">
          <div className="grid gap-3 sm:grid-cols-3">
            {urgencyOptions.map((item) => (
              <OptionCard
                key={item.id}
                type="radio"
                name="urgency"
                checked={selection.urgency === item.id}
                onChange={() => update({ urgency: item.id })}
                label={item.label}
                hint={item.hint}
              />
            ))}
          </div>
        </Step>
      </div>

      <aside ref={estimateRef} id="estimate" className="scroll-mt-24 space-y-5 lg:sticky lg:top-24">
        <div className="rounded-3xl bg-gradient-to-br from-[var(--primary)] to-sky-500 p-6 text-white shadow-[0_30px_60px_rgba(0,119,182,0.25)] sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-100">Your estimate</p>
            <div className="inline-flex rounded-full bg-white/10 p-1 text-xs font-semibold" role="group" aria-label="Currency">
              {(["INR", "USD"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  aria-pressed={currency === code}
                  className={`rounded-full px-3 py-1 transition ${currency === code ? "bg-white text-[var(--primary)]" : "text-sky-100 hover:text-white"}`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div aria-live="polite">
            <p className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{costLabel}</p>
            <p className="mt-2 text-sm text-sky-100">{type.label}, built in about {weeksLabel}</p>
          </div>

          <dl className="mt-6 space-y-3 border-t border-white/20 pt-5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-sky-100">Estimated timeline</dt>
              <dd className="font-semibold">{weeksLabel}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-sky-100">Yearly maintenance</dt>
              <dd className="text-right font-semibold">{formatRange(result.maintenance, currency)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-sky-100">Features selected</dt>
              <dd className="font-semibold">{selection.features.length}</dd>
            </div>
          </dl>

          <p className="mt-5 text-xs leading-5 text-sky-100/90">
            Indicative range for budgeting, not a quote. Hosting, third-party subscriptions and AI usage fees are extra.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7" aria-labelledby="quote-form-heading">
          <h2 id="quote-form-heading" className="text-lg font-bold text-[var(--navy)]">
            Get a detailed quote for this estimate
          </h2>
          <p className="mt-1 text-sm text-slate-500">We&apos;ll review your selections and reply with a phased scope and a firm price range. Free, no obligation.</p>

          <div className="mt-5 space-y-3">
            <input aria-label="Full name" name="fullName" required maxLength={100} placeholder="Full name" className={fieldClass} />
            <input aria-label="Email" name="email" type="email" required maxLength={254} placeholder="Work email" className={fieldClass} />
            <input aria-label="Phone or WhatsApp (optional)" name="phone" type="tel" maxLength={30} placeholder="Phone / WhatsApp (optional)" className={fieldClass} />
            <textarea
              aria-label="Anything else we should know? (optional)"
              name="notes"
              rows={3}
              maxLength={2000}
              placeholder="Anything else we should know? (optional)"
              className={`${fieldClass} h-auto resize-y py-3`}
            />
          </div>

          <label className="mt-4 flex items-start gap-3 text-xs text-slate-600">
            <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[var(--primary)]" />
            <span>
              I agree to oryensolutions contacting me about this estimate, as described in the{" "}
              <Link href={routes.privacy} className="font-semibold text-[var(--primary)] underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send me a detailed quote"}
            {!loading ? <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /> : null}
          </button>
        </form>
      </aside>

      {/* Compact live estimate for phones, where the full card sits below all the questions. */}
      <a
        href="#estimate"
        aria-hidden={!showMobileBar}
        tabIndex={showMobileBar ? undefined : -1}
        className={`fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-2xl bg-[var(--primary)] px-5 py-3 text-white shadow-[0_16px_40px_rgba(2,16,36,0.35)] transition duration-200 lg:hidden ${
          showMobileBar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <span>
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-sky-300">Estimate</span>
          <span className="block text-base font-extrabold">{costLabel}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-semibold">
          Get quote
          <ArrowRightIcon className="h-4 w-4" />
        </span>
      </a>
    </div>
  );
}
