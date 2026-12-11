import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";
import Stars from "@/components/ui/Stars";

export default function Reviews() {
  const r = site.reviewsIntro;
  return (
    <section id="reviews" className="sec">
      <div className="wrap">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow={r.eyebrow} title={r.title} className="mb-0" />
          <Reveal>
            <div className="flex items-center gap-4 rounded-2xl bg-soft px-6 py-4">
              <span className="font-head text-5xl font-black text-brand">
                {site.rating}
              </span>
              <div>
                <Stars />
                <div className="text-sm font-semibold">
                  {site.reviewCount} Google reviews
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.reviews.map((rv, i) => (
            <Reveal key={rv.name} delay={(i % 3) * 0.08} className="h-full">
              <figure className="card flex h-full flex-col p-7">
                <Stars className="h-5 w-5" />
                <blockquote className="mt-4 flex-1 text-slate-700">
                  “{rv.text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand font-bold text-white">
                    {rv.name[0]}
                  </span>
                  <span className="leading-tight">
                    <span className="block font-bold text-brand">
                      {rv.name}
                    </span>
                    <span className="flex items-center gap-1 text-sm">
                      <Icon
                        name="badge-check"
                        className="h-4 w-4 text-accent"
                      />
                      Verified · {rv.loc}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
