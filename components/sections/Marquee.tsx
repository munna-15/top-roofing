import { site } from "@/config";
import Icon from "@/components/ui/Icon";

export default function Marquee() {
  return (
    <div
      className="overflow-hidden bg-accent py-5 text-ink"
      aria-label="Trust badges"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <div
            key={k}
            className="flex shrink-0 items-center gap-10 pr-10"
            aria-hidden={k === 1}
          >
            {site.marquee.map((m) => (
              <span
                key={m}
                className="flex items-center gap-10 whitespace-nowrap font-display text-2xl italic md:text-3xl"
              >
                {m}
                <Icon name="sparkles" className="h-5 w-5" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
