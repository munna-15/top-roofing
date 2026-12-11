import { site } from "@/config";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand">
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path d="M2 24 16 7l14 17h-5.5L16 14 7.5 24z" fill="var(--accent)" />
          <path
            d="M9 27h14"
            stroke="#fff"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={`block font-head text-[22px] font-black tracking-tight ${light ? "text-white" : "text-brand"}`}
        >
          {site.logoText.first}{" "}
          <span className="text-accent">{site.logoText.second}</span>
        </span>
        <span
          className={`mt-1 block text-[11px] font-bold tracking-[0.35em] ${light ? "text-white/60" : "text-slate-500"}`}
        >
          {site.logoText.sub}
        </span>
      </span>
    </span>
  );
}
