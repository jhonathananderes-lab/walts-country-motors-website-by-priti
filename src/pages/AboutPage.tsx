import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business, fullAddress, serviceAreas } from "@/data/business";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Walt's Country Motors",
  description:
    "Walt's Country Motors has served Colchester, CT since 1960 with auto repair, engine rebuilding, collision repair and used car sales.",
  path: "/about",
});

const values = business.principles.split(". ").map((value) => value.replace(/\.$/, ""));

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageHero
        eyebrow={`About · Since ${business.founded}`}
        label="Serving Colchester since 1960."
        lines={["Serving Colchester", <span key="s" className="serif-accent text-accent">since 1960.</span>]}
        intro="A local shop for domestic and foreign vehicles, offering mechanical repair, collision restoration and used car sales."
        image="/images/about-hero-poster.jpg"
        alt="Walt's Country Motors representative standing in front of the shop and parked sports cars"
        video
      >
        <Button href="/contact" variant="solid">
          Get in touch
        </Button>
      </PageHero>

      <section className="section-y bg-ink">
        <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="Our story"
              id="story-heading"
              label="How we got here."
              size="md"
              lines={["How we", <span key="g" className="serif-accent text-accent">got here.</span>]}
            />
            <p className="lede mt-10 max-w-md" data-reveal="fade">
              Walt&apos;s Country Motors has been part of Colchester since {business.founded}, helping drivers keep their
              vehicles running and looking right.
            </p>
            <p className="mt-6 leading-relaxed text-mute" data-reveal="fade">
              Our work spans routine maintenance, engine repair and rebuilding, collision restoration, insurance claims
              assistance and used vehicle buying and selling.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ImageReveal
              src="/images/walts/repair-bay.jpg"
              alt="Vehicle in a repair bay with tools nearby"
              className="aspect-[4/5] w-full sm:aspect-[16/11] lg:aspect-[16/11]"
              sizes="(min-width: 1024px) 58vw, 100vw"
              parallax={0.1}
            />
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line-soft bg-ink-2">
        <div className="shell">
          <SectionHeading
            index="02"
            eyebrow="Our values"
            id="values-heading"
            label="What we stand on."
            size="md"
            lines={["What we", <span key="s" className="serif-accent text-accent">stand on.</span>]}
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((value, i) => (
              <div key={value} className="border-t border-line pt-6" data-reveal="fade">
                <p className="eyebrow text-accent">0{i + 1}</p>
                <h3 className="mt-4 text-xl font-light uppercase">{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ink">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              index="03"
              eyebrow="Find us"
              id="location-heading"
              label="Right here in Colchester."
              size="md"
              lines={["Right here in", <span key="c" className="serif-accent text-accent">Colchester.</span>]}
            />
            <p className="lede mt-10 max-w-md" data-reveal="fade">
              {fullAddress}
            </p>
            <p className="mt-6 leading-relaxed text-mute" data-reveal="fade">
              Serving {serviceAreas.join(", ")}.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5" data-reveal="fade">
            <Button href={business.phone.href} variant="solid" icon="phone">
              {business.phone.display}
            </Button>
            <Button href="/services">Explore our services</Button>
          </div>
        </div>
      </section>
    </>
  );
}
