import Image from "@/lib/next-image";
import Link from "@/lib/next-link";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/data/business";
import { services } from "@/data/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Auto Repair & Collision Services",
  description:
    "Explore 13 automotive services in Colchester, CT, including engine rebuilding, collision repair, diagnostics, maintenance and used car buying and selling.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <PageHero
        eyebrow="Services · Colchester, CT"
        label="Repair, restoration and maintenance."
        lines={["Repair, restoration", <span key="m" className="serif-accent text-accent">and maintenance.</span>]}
        intro="From oil changes and diagnostics to engine rebuilding, collision restoration and used car sales."
        image="/images/walts/mechanic-suv.jpg"
        alt="Technician inspecting a white SUV with the hood open in a repair bay"
      >
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <Button href={business.phone.href} variant="solid" icon="phone">
            {business.phone.display}
          </Button>
          <Button href="/contact">Request an estimate</Button>
        </div>
      </PageHero>

      <nav aria-label="Service index" className="sticky top-18 z-30 border-y border-line bg-ink/90 backdrop-blur-md lg:top-22">
        <ul className="shell flex gap-6 overflow-x-auto py-4 [scrollbar-width:none]">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a href={`#${s.slug}`} className="link-line eyebrow whitespace-nowrap text-bone/70 hover:text-bone">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-label="All services" className="bg-ink">
        <div className="shell">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-40 gap-8 border-b border-line py-16 md:grid-cols-12 md:gap-10 lg:py-24"
            >
              <div className={`md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}>
                <div className="group relative aspect-[4/3] overflow-hidden bg-ink-2" data-reveal="clip">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="img-grade object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.05]"
                  />
                </div>
              </div>
              <div className={`flex flex-col justify-center md:col-span-6 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
                <span className="eyebrow text-accent" data-reveal="fade">
                  {pad(i + 1)} / {pad(services.length)}
                </span>
                <h2 className="display-md mt-6" data-reveal="fade">
                  {s.name}
                </h2>
                <p className="lede mt-6 max-w-md" data-reveal="fade">
                  {s.summary}
                </p>
                <div className="mt-8 flex flex-wrap gap-6" data-reveal="fade">
                  <Link href={`/services/${s.slug}`} className="link-line text-sm text-bone">
                    Learn more
                  </Link>
                  <Link href="/contact" className="link-line text-sm text-mute hover:text-bone">
                    Ask a question
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-y bg-ink-2" aria-labelledby="help-heading">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow="Have a question?"
            id="help-heading"
            label="Call us and we'll point you in the right direction."
            size="md"
            className="lg:col-span-7"
            lines={["Call us and we'll", <span key="h" className="serif-accent text-accent">point you in the right direction.</span>]}
          />
          <div className="space-y-6 lg:col-span-4 lg:col-start-9" data-reveal="fade">
            <p className="text-mute">
              Tell us what the vehicle is doing and we&apos;ll explain the next step before any work begins.
            </p>
            <Button href={business.phone.href} variant="solid" icon="phone">
              Call {business.phone.display}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
