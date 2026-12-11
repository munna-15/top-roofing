"use client";
import { Fragment, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

type Tag = "h1" | "h2" | "h3" | "p" | "span";

export default function SplitReveal({
  text,
  as = "h2",
  className = "",
  trigger = "scroll",
  delay = 0,
}: {
  text: string;
  as?: Tag;
  className?: string;
  trigger?: "scroll" | "mount";
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el.querySelectorAll(".sw-in"),
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.07,
          delay,
          scrollTrigger:
            trigger === "scroll"
              ? { trigger: el, start: "top 88%", once: true }
              : undefined,
        },
      );
    });
    return () => mm.revert();
  }, [text, trigger, delay]);

  const Tag = as as React.ElementType;
  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.12em] align-bottom"
          >
            <span className="sw-in inline-block">{w}</span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
