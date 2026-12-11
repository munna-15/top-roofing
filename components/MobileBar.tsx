import { site } from "@/config";
import Icon from "@/components/ui/Icon";

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 shadow-[0_-4px_20px_rgba(0,0,0,0.15)] lg:hidden">
      <a
        href={site.phoneHref}
        className="flex items-center justify-center gap-2 bg-brand py-4 font-bold text-white"
      >
        <Icon name="phone" className="h-5 w-5" />
        Call Now
      </a>
      <a
        href="#quote"
        className="flex items-center justify-center gap-2 bg-accent py-4 font-bold text-white"
      >
        Free Estimate
      </a>
    </div>
  );
}
