"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/config";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";
import Img from "@/components/ui/Img";

const q = site.quote;
const round = (n: number) =>
  (Math.round(n / 100) * 100).toLocaleString("en-US");

/* Demo only: POST to Formspree / Netlify / your CRM inside onSubmit. */
export default function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<string | null>(null);
  const [mat, setMat] = useState(0);
  const [sqft, setSqft] = useState<number>(q.sqft.default);

  const estimate = useMemo(() => {
    const m = q.materials[mat];
    return `$${round(sqft * m.low)} – $${round(sqft * m.high)}`;
  }, [mat, sqft]);

  const choice = "rounded-xl border-2 p-4 text-left font-bold transition";
  const on = "border-accent bg-accent/10 text-brand";
  const off = "border-slate-200 bg-white text-slate-700 hover:border-accent/60";

  return (
    <section
      id="quote"
      className="relative isolate overflow-hidden bg-ink py-16 text-white md:py-24"
    >
      <div className="absolute inset-0 -z-10 opacity-30">
        <Img src={q.bgImage} alt="" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/70" />

      <div className="wrap grid gap-14 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
        <div>
          <SectionHead
            light
            eyebrow={q.eyebrow}
            title={q.title}
            sub={q.sub}
            className="mb-8"
          />
          <ul className="space-y-3">
            {q.bullets.map((b) => (
              <li
                key={b}
                className="flex items-center gap-3 font-semibold text-white"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-accent">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <a href={site.phoneHref} className="btn btn-outline mt-9">
            <Icon name="phone" className="h-4 w-4" />
            Prefer to talk? {site.phoneNumber}
          </a>
        </div>

        <div className="rounded-3xl bg-white p-6 text-slate-600 shadow-2xl md:p-9">
          {step < 3 && (
            <div
              className="mb-7 flex gap-2"
              aria-label={`Step ${step + 1} of 3`}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-accent" : "bg-slate-200"}`}
                />
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && (
                <>
                  <h3 className="mb-5 text-2xl">What do you need?</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {q.services.map((s) => (
                      <button
                        key={s}
                        onClick={() => setService(s)}
                        className={`${choice} ${service === s ? on : off}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <button
                    disabled={!service}
                    onClick={() => setStep(1)}
                    className="btn mt-7 disabled:opacity-40"
                  >
                    Continue
                    <Icon name="arrow-right" className="h-5 w-5" />
                  </button>
                </>
              )}

              {step === 1 && (
                <>
                  <h3 className="mb-5 text-2xl">Roof details</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {q.materials.map((m, i) => (
                      <button
                        key={m.label}
                        onClick={() => setMat(i)}
                        className={`${choice} ${mat === i ? on : off}`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <label
                    className="mt-6 block font-bold text-brand"
                    htmlFor="sqft"
                  >
                    Roof size:{" "}
                    <span className="text-accent">
                      {sqft.toLocaleString("en-US")} sq ft
                    </span>
                  </label>
                  <input
                    id="sqft"
                    type="range"
                    min={q.sqft.min}
                    max={q.sqft.max}
                    step={q.sqft.step}
                    value={sqft}
                    onChange={(e) => setSqft(Number(e.target.value))}
                    className="mt-3 w-full accent-[var(--accent)]"
                  />
                  <div className="mt-6 rounded-xl bg-brand p-5 text-white">
                    <div className="text-xs font-bold uppercase tracking-widest text-white/60">
                      Ballpark range
                    </div>
                    <div className="font-head text-3xl font-black md:text-4xl">
                      {estimate}
                    </div>
                  </div>
                  <div className="mt-7 flex gap-3">
                    <button
                      onClick={() => setStep(0)}
                      className="btn btn-outline-dark"
                    >
                      Back
                    </button>
                    <button onClick={() => setStep(2)} className="btn">
                      Continue
                      <Icon name="arrow-right" className="h-5 w-5" />
                    </button>
                  </div>
                </>
              )}

              {step === 2 && (
                <form
                  className="grid gap-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep(3);
                  }}
                >
                  <h3 className="text-2xl">Where should we send it?</h3>
                  <p className="mb-1 text-sm">
                    {service} · {q.materials[mat].label} ·{" "}
                    {sqft.toLocaleString("en-US")} sq ft ·{" "}
                    <strong className="text-brand">{estimate}</strong>
                  </p>
                  <input
                    className="field"
                    name="name"
                    placeholder="Full name"
                    autoComplete="name"
                    required
                  />
                  <input
                    className="field"
                    name="phone"
                    type="tel"
                    placeholder="Phone"
                    autoComplete="tel"
                    required
                  />
                  <input
                    className="field"
                    name="email"
                    type="email"
                    placeholder="Email"
                    autoComplete="email"
                    required
                  />
                  <p className="text-xs text-slate-500">{q.disclaimer}</p>
                  <div className="mt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="btn btn-outline-dark"
                    >
                      Back
                    </button>
                    <button type="submit" className="btn">
                      Send My Estimate
                    </button>
                  </div>
                </form>
              )}

              {step === 3 && (
                <div role="status" className="py-8 text-center">
                  <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-700">
                    <Icon name="check" className="h-8 w-8" />
                  </span>
                  <h3 className="mb-2 text-3xl">Thank you!</h3>
                  <p>
                    We&apos;ll call you shortly to schedule your free
                    inspection.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
