import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import Img from "@/components/ui/Img";

export default function Offers() {
  const w = site.warranty;
  const f = site.financing;
  return (
    <section className="sec">
      <div className="wrap grid gap-6 lg:grid-cols-2">
        <Reveal className="h-full">
          <article className="relative isolate flex h-full min-h-[460px] flex-col justify-end overflow-hidden rounded-3xl p-8 text-white md:p-10">
            <div className="absolute inset-0 -z-10">
              <Img
                src={w.image}
                alt="Finished roof covered by lifetime warranty"
              />
            </div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/20" />
            <span className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-red-400">
              {w.eyebrow}
            </span>
            <h2 className="text-4xl text-white md:text-5xl">{w.title}</h2>
            <p className="mt-3 max-w-md text-white/80">{w.text}</p>
            <ul className="mt-5 space-y-2">
              {w.points.map((p) => (
                <li key={p} className="flex items-center gap-2 font-semibold">
                  <Icon name="check" className="h-5 w-5 text-red-400" />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <Reveal delay={0.1} className="h-full">
          <article className="flex h-full min-h-[460px] flex-col justify-between rounded-3xl bg-accent p-8 text-white md:p-10">
            <div>
              <span className="mb-3 block text-sm font-bold uppercase tracking-[0.18em] text-white/80">
                {f.eyebrow}
              </span>
              <div className="font-head text-8xl font-black leading-none md:text-9xl">
                {f.big}
              </div>
              <div className="mt-1 text-lg font-bold">{f.bigLabel}</div>
            </div>
            <div>
              <h2 className="mb-4 mt-8 text-3xl text-white md:text-4xl">
                {f.title}
              </h2>
              <ul className="mb-6 space-y-2">
                {f.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 font-semibold">
                    <Icon name="check" className="h-5 w-5" />
                    {p}
                  </li>
                ))}
              </ul>
              <a href={f.cta.href} className="btn btn-white">
                {f.cta.label}
                <Icon name="arrow-right" className="h-5 w-5" />
              </a>
              <p className="mt-4 text-xs text-white/75">{f.note}</p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
