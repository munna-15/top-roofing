import { site } from "@/config";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

export default function TrustBar() {
  return (
    <section className="pt-16">
      <div className="wrap">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {site.trust.map((t) => (
              <div key={t.title} className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Icon name={t.icon} className="h-7 w-7" />
                </span>
                <div className="leading-snug">
                  <div className="font-head text-lg font-extrabold text-brand">
                    {t.title}
                  </div>
                  <div className="text-sm">{t.text}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
