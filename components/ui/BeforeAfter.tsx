"use client";
import { useState } from "react";
import Img from "./Img";

export default function BeforeAfter({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-[4/3] select-none overflow-hidden rounded-2xl bg-slate-200">
      <div className="absolute inset-0">
        <Img src={after} alt={`${alt} after`} />
      </div>
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Img src={before} alt={`${alt} before`} />
      </div>

      <span className="absolute left-3 top-3 rounded bg-black/65 px-2.5 py-1 text-xs font-bold tracking-wider text-white">
        BEFORE
      </span>
      <span className="absolute right-3 top-3 rounded bg-accent px-2.5 py-1 text-xs font-bold tracking-wider text-white">
        AFTER
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent font-bold text-white shadow-lg ring-4 ring-white/70">
          ↔
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Before and after comparison slider"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
