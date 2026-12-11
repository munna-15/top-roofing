"use client";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { site } from "@/config";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <div className="sticky top-0 z-50">
      {/* Slim top bar, always visible */}
      <div className="bg-ink text-[13px] text-white/90">
        <div className="wrap flex h-9 items-center justify-between gap-4">
          <span className="flex min-w-0 items-center gap-2 font-semibold">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
            </span>
            <span className="truncate">{site.topBar}</span>
          </span>

          <span className="hidden shrink-0 items-center gap-5 md:flex">
            <span>{site.hours}</span>
            <span className="text-white/30">|</span>
            <span>Licensed & Insured in PA{site.licenseNumber}</span>
          </span>

          <a
            href={site.phoneHref}
            className="flex shrink-0 items-center gap-1.5 font-bold text-white md:hidden"
          >
            <Icon name="phone" className="h-3.5 w-3.5 text-red-400" />
            {site.phoneNumber}
          </a>
        </div>
      </div>

      <header
        className={`relative border-b border-slate-200 bg-white/95 backdrop-blur transition-shadow duration-300 ${
          scrolled ? "shadow-lg" : ""
        }`}
      >
        <div
          className={`wrap flex items-center gap-6 transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}
        >
          <a
            href="#"
            className="mr-auto shrink-0 lg:mr-0"
            aria-label={site.businessName}
          >
            <Logo />
          </a>

          <nav
            aria-label="Main"
            className="hidden flex-1 items-center justify-center gap-7 lg:flex"
          >
            {site.nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="whitespace-nowrap text-[15px] font-semibold text-brand transition hover:text-accent"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={site.phoneHref}
            className="hidden shrink-0 items-center gap-3 whitespace-nowrap xl:flex"
            aria-label={`Call ${site.phoneNumber}`}
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/10 text-accent">
              <Icon name="phone" className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-semibold text-slate-500">
                Call 24/7
              </span>
              <span className="block font-head text-lg font-extrabold text-brand">
                {site.phoneNumber}
              </span>
            </span>
          </a>

          <a
            href={site.headerCta.href}
            className="btn hidden !px-5 !py-3 sm:inline-flex"
          >
            {site.headerCta.label}
          </a>

          <button
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-brand lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "x" : "menu"} className="h-7 w-7" />
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full flex flex-col gap-1 border-t border-slate-200 bg-white p-5 shadow-xl lg:hidden"
            >
              {site.nav.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 font-semibold text-brand transition hover:bg-soft hover:text-accent"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={site.headerCta.href}
                onClick={() => setOpen(false)}
                className="btn mt-2"
              >
                {site.headerCta.label}
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
