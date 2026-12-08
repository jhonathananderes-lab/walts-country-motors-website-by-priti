import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business, serviceAreas } from "@/data/business";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Areas We Serve",
  description:
    "Walt's Country Motors serves Colchester, Hebron, Marlborough, Salem, East Hampton and East Haddam, Connecticut.",
  path: "/areas-we-serve",
});

export default function AreasPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Areas We Serve", path: "/areas-we-serve" },
        ])}
      />

      <PageHero
        eyebrow="Areas We Serve · Connecticut"
        label="Local to Colchester and beyond."
        lines={["Local to Colchester", <span key="b" className="serif-accent text-accent">and beyond.</span>]}
        intro="Auto repair, collision service and used car inquiries for drivers in six Connecticut towns."
        image="/images/walts/blue-car-lot.jpg"
        alt="Vehicle parked outside the shop in Colchester"
      >
        <Button href={business.phone.href} variant="solid" icon="phone">
          {business.phone.display}
        </Button>
      </PageHero>

      <section className="section-y bg-ink">
        <div className="shell">
          <SectionHeading
            index="01"
            eyebrow="Service areas"
            id="areas-heading"
            label="Where we work."
            size="md"
            lines={["Where we", <span key="w" className="serif-accent text-accent">work.</span>]}
          />
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3" data-stagger>
            {serviceAreas.map((area) => (
              <li key={area} className="border border-line px-4 py-6 text-center text-bone/80">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y border-t border-line-soft bg-ink-2">
        <div className="shell text-center">
          <h2 className="display-md">Don&apos;t see your town?</h2>
          <p className="lede mx-auto mt-6 max-w-xl">
            Give us a call and we&apos;ll let you know how we can help.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href={business.phone.href} variant="solid" icon="phone">
              {business.phone.display}
            </Button>
            <Button href="/contact">Send a message</Button>
          </div>
        </div>
      </section>
    </>
  );
}
