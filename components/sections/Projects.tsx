import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import BeforeAfter from "@/components/ui/BeforeAfter";

export default function Projects() {
  const p = site.projectsIntro;
  return (
    <section id="projects" className="sec bg-soft">
      <div className="wrap">
        <SectionHead eyebrow={p.eyebrow} title={p.title} sub={p.sub} center />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.projects.map((pr, i) => (
            <Reveal key={pr.title} delay={i * 0.1}>
              <article className="card overflow-hidden p-3">
                <BeforeAfter
                  before={pr.before}
                  after={pr.after}
                  alt={`${pr.title} in ${pr.location}`}
                />
                <div className="px-3 pb-3 pt-5">
                  <span className="text-sm font-bold text-accent">
                    {pr.category}
                  </span>
                  <h3 className="text-xl">{pr.title}</h3>
                  <p className="text-sm">{pr.location}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
