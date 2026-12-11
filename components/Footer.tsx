import { site } from "@/config";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";
import Year from "@/components/ui/Year";

export default function Footer() {
  return (
    <footer className="bg-ink text-slate-400">
      <div className="wrap grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs">{site.footer.about}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {site.footer.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-accent"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-lg text-white">Services</h3>
          <ul className="space-y-2">
            {site.services.map((s) => (
              <li key={s.title}>
                <a href="#services" className="transition hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg text-white">Quick links</h3>
          <ul className="space-y-2">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#quote" className="transition hover:text-white">
                Free Estimate
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg text-white">Contact</h3>
          <ul className="space-y-3">
            <li className="flex gap-2">
              <Icon
                name="phone"
                className="mt-1 h-4 w-4 shrink-0 text-red-400"
              />
              <a href={site.phoneHref} className="hover:text-white">
                {site.phoneNumber}
              </a>
            </li>
            <li className="flex gap-2">
              <Icon
                name="mail"
                className="mt-1 h-4 w-4 shrink-0 text-red-400"
              />
              <a
                href={`mailto:${site.email}`}
                className="break-all hover:text-white"
              >
                {site.email}
              </a>
            </li>
            <li className="flex gap-2">
              <Icon
                name="map-pin"
                className="mt-1 h-4 w-4 shrink-0 text-red-400"
              />
              {site.address}
            </li>
            <li className="flex gap-2">
              <Icon
                name="clock"
                className="mt-1 h-4 w-4 shrink-0 text-red-400"
              />
              {site.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm">
        © <Year /> {site.businessName}. Licensed & Insured in PA
        {site.licenseNumber}. All rights reserved.
      </div>
    </footer>
  );
}
