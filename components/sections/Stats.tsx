import { site } from "@/config";
import CountUp from "@/components/motion/CountUp";

export default function Stats() {
  return (
    <section className="bg-surface pb-24 md:pb-32">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 px-5 md:grid-cols-4">
        {site.stats.map((s) => (
          <div key={s.label} className="border-t border-brand/20 pt-5">
            <div className="font-display text-6xl text-brand md:text-7xl">
              <CountUp
                value={s.value}
                suffix={s.suffix}
                decimals={s.decimals}
              />
            </div>
            <div className="mt-2 text-sm font-bold uppercase tracking-widest text-brand/60">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
