import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";
import Img from "@/components/ui/Img";
import CountUp from "@/components/ui/CountUp";

export default function About() {
  const a = site.about;
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-2 border-accent/30" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
                <Img src={a.image} alt={`${site.businessName} crew`} />
              </div>
              <div className="absolute -bottom-6 -right-2 rounded-2xl bg-accent p-6 text-white shadow-2xl md:-right-6">
                <div className="font-head text-5xl font-black">
                  {a.badge.value}
                </div>
                <div className="max-w-[10rem] text-sm font-semibold leading-snug">
                  {a.badge.label}
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHead eyebrow={a.eyebrow} title={a.title} className="mb-6" />
            <Reveal delay={0.1}>
              {a.text.map((t) => (
                <p key={t} className="mb-4">
                  {t}
                </p>
              ))}
              <ul className="my-6 grid gap-3 sm:grid-cols-2">
                {a.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-2 font-semibold text-brand"
                  >
                    <Icon name="check" className="h-5 w-5 text-accent" />
                    {p}
                  </li>
                ))}
              </ul>
              <a href={a.cta.href} className="btn btn-navy">
                {a.cta.label}
                <Icon name="arrow-right" className="h-5 w-5" />
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-20">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-slate-200 md:grid-cols-4">
            {site.stats.map((s) => (
              <div key={s.label} className="bg-soft p-7 text-center">
                <div className="font-head text-4xl font-black text-brand md:text-5xl">
                  <CountUp
                    value={s.value}
                    suffix={s.suffix}
                    decimals={s.decimals}
                  />
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-500">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
