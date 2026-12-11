import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Img from "@/components/ui/Img";

export default function Team() {
  const t = site.team;
  return (
    <section id="team" className="sec bg-soft">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} center />
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <article className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-xl">
                <div className="aspect-[4/5] overflow-hidden">
                  <Img
                    src={m.image}
                    alt={`${m.name}, ${m.role}`}
                    className="transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="border-t-4 border-accent p-5">
                  <h3 className="text-xl">{m.name}</h3>
                  <p className="text-sm font-semibold">{m.role}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
