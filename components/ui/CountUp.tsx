"use client";
import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";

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
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    const fmt = (n: number) => {
      const [i, d] = n.toFixed(decimals).split(".");
      return (
        i.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (d ? "." + d : "") + suffix
      );
    };
    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => {
        el.textContent = fmt(v);
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, decimals]);

  return (
    <span ref={ref}>
      {(0).toFixed(decimals)}
      {suffix}
    </span>
  );
}
