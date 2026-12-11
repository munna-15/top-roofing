import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";
import Img from "@/components/ui/Img";

export default function Services() {
  const s = site.servicesIntro;
  return (
    <section id="services" className="sec bg-soft">
      <div className="wrap">
        <SectionHead eyebrow={s.eyebrow} title={s.title} sub={s.sub} center />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.services.map((v, i) => (
            <Reveal key={v.title} delay={(i % 3) * 0.08} className="h-full">
              <article className="card group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Img
                    src={v.image}
                    alt={`${v.title} in ${site.city}, ${site.state}`}
                    className="transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute -bottom-0 left-5 grid h-14 w-14 translate-y-1/2 place-items-center rounded-xl bg-accent text-white shadow-lg">
                    <Icon name={v.icon} className="h-7 w-7" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 pt-10">
                  <h3 className="mb-2 text-2xl">{v.title}</h3>
                  <p>{v.text}</p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {v.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <Icon
                          name="check"
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#quote"
                    className="mt-auto inline-flex items-center gap-2 pt-6 font-bold text-accent transition hover:gap-3"
                  >
                    Get a free quote
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
