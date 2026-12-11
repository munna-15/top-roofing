import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

export default function CtaBand() {
  return (
    <section className="bg-accent py-14 text-white">
      <Reveal>
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl text-white md:text-5xl">
              {site.cta.title}
            </h2>
            <p className="mt-2 text-white/85">{site.cta.text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.cta.primary.href} className="btn btn-white">
              {site.cta.primary.label}
            </a>
            <a href={site.phoneHref} className="btn btn-outline">
              <Icon name="phone" className="h-4 w-4" />
              {site.phoneNumber}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
