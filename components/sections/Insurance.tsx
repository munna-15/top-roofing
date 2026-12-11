import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";
import Img from "@/components/ui/Img";

export default function Insurance() {
  const i = site.insurance;
  return (
    <section className="sec bg-brand">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10">
            <Img src={i.image} alt="Storm damaged roof inspection" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand shadow-lg">
              <Icon name="shield" className="h-4 w-4 text-accent" />
              Insurance claim specialists
            </span>
          </div>
        </Reveal>

        <div>
          <SectionHead
            light
            eyebrow={i.eyebrow}
            title={i.title}
            sub={i.text}
            className="mb-8"
          />
          <ol className="mb-9 space-y-5">
            {i.steps.map((s, idx) => (
              <Reveal key={s.title} delay={idx * 0.1}>
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent font-head text-lg font-black text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-xl text-white">{s.title}</h3>
                    <p className="text-white/70">{s.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <a href={i.cta.href} className="btn">
            {i.cta.label}
            <Icon name="arrow-right" className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
