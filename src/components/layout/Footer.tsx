import Image from "@/lib/next-image";
import Link from "@/lib/next-link";
import { business, fullAddress } from "@/data/business";
import { primaryNav, secondaryNav } from "@/data/navigation";
import { services } from "@/data/services";
import { BackToTop } from "./BackToTop";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="shell pt-24 pb-10 lg:pt-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal="fade">
            <Image src="/images/logo-walts.png" alt={business.logoAlt} width={640} height={640} className="h-20 w-auto" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mute">{business.shortDescription}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8" data-stagger>
            <div>
              <h3 className="eyebrow mb-6">Navigate</h3>
              <ul className="space-y-3 text-sm">
                {[...primaryNav, ...secondaryNav].map((item) => (
                  <li key={item.href}>
                    <Link className="link-line text-bone/80 hover:text-bone" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow mb-6">Services</h3>
              <ul className="space-y-3 text-sm">
                {services.slice(0, 7).map((s) => (
                  <li key={s.slug}>
                    <Link className="link-line text-bone/80 hover:text-bone" href={`/services#${s.slug}`}>
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow mb-6">Visit</h3>
              <address className="space-y-3 text-sm text-bone/80 not-italic">
                <a className="link-line block hover:text-bone" href={business.directionsUrl} target="_blank" rel="noopener noreferrer">
                  {business.address.street}
                  <br />
                  {business.address.city}, {business.address.region} {business.address.postalCode}
                </a>
                <a className="link-line block hover:text-bone" href={business.phone.href}>
                  {business.phone.display}
                </a>
                <a className="link-line block break-all hover:text-bone" href={business.email.href}>
                  {business.email.display}
                </a>
              </address>
            </div>
            <div>
              <h3 className="eyebrow mb-6">Hours</h3>
              <dl className="space-y-3 text-sm">
                {business.hours.map((h) => (
                  <div key={h.label}>
                    <dt className="text-mute">{h.short}</dt>
                    <dd className="text-bone/80">{h.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-8 flex flex-col gap-2 text-sm">
                {business.social.map((s) => (
                  <li key={s.href}>
                    <a className="link-line text-bone/80 hover:text-bone" href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 lg:mt-32" aria-hidden="true" data-split="">
          <span className="split-line">
            <span className="split-inner block text-center text-[16.5vw] leading-[0.82] font-extralight tracking-[-0.055em] text-bone/95 3xl:text-[290px]">
              {business.wordmark}
            </span>
          </span>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 text-xs text-mute sm:flex-row sm:items-center">
          <p>
            © {year} {business.name} · {fullAddress} · Since {business.founded}
          </p>
          <p className="flex items-center gap-2.5">
            Powered by
            <Image src="/images/avd-logo.png" alt="AVD logo" width={160} height={160} className="h-6 w-6" />
            <span className="font-semibold tracking-[0.2em] text-bone/80">AVD</span>
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
