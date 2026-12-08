import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/data/business";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Used Cars for Sale",
  description:
    "Used car buying and selling in Colchester, CT. Inventory coming soon — call (860) 537-1178 to ask about available vehicles.",
  path: "/used-cars-for-sale",
});

export default function UsedCarsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Used Cars", path: "/used-cars-for-sale" },
        ])}
      />

      <PageHero
        eyebrow="Used Cars · Colchester, CT"
        label="Used cars. Coming soon."
        lines={["Used cars.", <span key="c" className="serif-accent text-accent">Coming soon.</span>]}
        intro="Walt's Country Motors buys and sells used vehicles. Call us to ask about buying, selling or inspecting a car."
        image="/images/walts/blue-car-lot.jpg"
        alt="Vehicle parked outside the shop in Colchester"
      >
        <Button href={business.phone.href} variant="solid" icon="phone">
          {business.phone.display}
        </Button>
      </PageHero>

      <section className="section-y bg-ink">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            index="01"
            eyebrow="Current inventory"
            id="inventory-heading"
            label="Coming soon."
            size="md"
            className="lg:col-span-7"
            lines={["Coming", <span key="s" className="serif-accent text-accent">soon.</span>]}
          />
          <div className="space-y-6 lg:col-span-5" data-reveal="fade">
            <p className="text-mute">
              We are not publishing vehicle listings, prices or specifications on this site yet. Call{" "}
              {business.phone.display} to ask about used vehicles or to discuss selling yours.
            </p>
            <Button href="/contact">Send an inquiry</Button>
          </div>
        </div>
      </section>
    </>
  );
}
