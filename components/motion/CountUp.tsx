"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function CountUp({
  value,
  suffix = "",
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (n: number) => {
      const [i, d] = n.toFixed(decimals).split(".");
      return (
        i.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (d ? "." + d : "") + suffix
      );
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = fmt(value);
      return;
    }
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: value,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = fmt(obj.v);
      },
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value, suffix, decimals]);

  return <span ref={ref}>{(0).toFixed(decimals) + suffix}</span>;
}
