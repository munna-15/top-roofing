"use client";
import { useEffect, useRef, useState } from "react";

export default function Img({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [bad, setBad] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // The image can fail before hydration, so onError may never fire. Check once on mount.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setBad(true);
  }, [src]);

  if (bad) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`h-full w-full bg-gradient-to-br from-slate-300 to-slate-400 ${className}`}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setBad(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
