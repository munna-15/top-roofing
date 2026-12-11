"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/config";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const f = site.faqsIntro;

  return (
    <section id="faq" className="sec bg-soft">
      <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow={f.eyebrow} title={f.title} className="mb-8" />
          <div className="rounded-2xl bg-brand p-6 text-white">
            <h3 className="mb-1 text-xl text-white">Still have questions?</h3>
            <p className="mb-4 text-white/75">
              Our team is happy to help, any time.
            </p>
            <a href={site.phoneHref} className="btn">
              <Icon name="phone" className="h-4 w-4" />
              {site.phoneNumber}
            </a>
          </div>
        </div>

        <div className="space-y-3">
          {site.faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200"
              >
                <button
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-head text-lg font-extrabold text-brand">
                    {item.q}
                  </span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 ${
                      isOpen
                        ? "rotate-45 bg-accent text-white"
                        : "bg-soft text-brand"
                    }`}
                  >
                    <Icon name="plus" className="h-5 w-5" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
