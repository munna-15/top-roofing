import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";

export default function Areas() {
  const a = site.areasIntro;
  return (
    <section id="areas" className="sec">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHead
            eyebrow={a.eyebrow}
            title={a.title}
            sub={a.sub}
            className="mb-8"
          />
          <Reveal>
            <ul className="mb-8 flex flex-wrap gap-3">
              {site.serviceAreas.map((c) => (
                <li
                  key={c}
                  className="inline-flex items-center gap-2 rounded-full bg-soft px-4 py-2 font-semibold text-brand ring-1 ring-slate-200"
                >
                  <Icon name="map-pin" className="h-4 w-4 text-accent" />
                  {c}, {site.state}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href={site.phoneHref} className="btn">
                <Icon name="phone" className="h-4 w-4" />
                Call {site.phoneNumber}
              </a>
              <a href="#quote" className="btn btn-outline-dark">
                Check My Address
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-500">{a.note}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200">
            <iframe
              title={`Map of ${site.businessName} service area`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="h-[380px] w-full md:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
