import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceFeature } from "@/components/ui/ServiceItem";
import { homepageServices } from "@/data/services";

export function ServicesSection() {
  const featured = homepageServices.filter((s) => s.featured);

  return (
    <section aria-labelledby="services-heading" className="section-y bg-ink">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Our services"
            id="services-heading"
            label="Everything your vehicle needs."
            className="lg:col-span-8"
            lines={["Everything your", "vehicle needs", <span key="n" className="serif-accent text-accent">under one roof.</span>]}
          />
          <div className="space-y-8 lg:col-span-4" data-reveal="fade">
            <p className="lede">
              From routine maintenance and diagnostics to engine rebuilding, collision restoration and used car sales.
            </p>
            <Button href="/services">View all services</Button>
          </div>
        </div>

        <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4 lg:gap-8">
          {featured.slice(0, 4).map((s, i) => (
            <ServiceFeature key={s.slug} service={s} index={i} href={`/services/${s.slug}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
