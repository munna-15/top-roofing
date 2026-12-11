import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";

export default function Process() {
  const p = site.processIntro;
  return (
    <section id="process" className="sec">
      <div className="wrap">
        <SectionHead eyebrow={p.eyebrow} title={p.title} center />
        <div className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 bg-slate-200 md:block" />
          {site.process.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="relative text-center">
                <span className="relative mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-brand text-white shadow-lg ring-8 ring-white">
                  <Icon name={s.icon} className="h-7 w-7" />
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-accent text-xs font-black">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mb-2 text-xl">{s.title}</h3>
                <p className="mx-auto max-w-xs text-[15px]">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
