"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/config";
import Icon from "@/components/ui/Icon";

export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const s = site.statement;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el.querySelectorAll(".sw"),
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 55%",
            scrub: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="sec bg-surface py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <span className="mb-8 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-10 bg-accent" />
          {s.eyebrow}
        </span>
        <p
          ref={ref}
          className="font-display text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.1] text-brand"
        >
          {s.text.split(" ").map((w, i) => (
            <span key={i} className="sw">
              {w}{" "}
            </span>
          ))}
        </p>
        <a href={s.cta.href} className="btn btn-dark mt-12">
          {s.cta.label}
          <Icon name="arrow-up-right" className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
