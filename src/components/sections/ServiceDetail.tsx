import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/data/business";
import { serviceDetails, services } from "@/data/services";
import { breadcrumbJsonLd } from "@/lib/seo";
import { pad } from "@/lib/utils";

function titleLines(name: string): ReactNode[] {
  const words = name.split(" ");
  const midpoint = Math.ceil(words.length / 2);
  return [
    words.slice(0, midpoint).join(" "),
    <span key="accent" className="serif-accent text-accent">
      {words.slice(midpoint).join(" ")}
    </span>,
  ];
}

export function ServiceDetail({ slug }: { slug: string }) {
  const service = services.find((item) => item.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) return null;

  const related = services.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />

      <PageHero
        eyebrow={`${service.name} · Colchester, CT`}
        label={service.name}
        lines={titleLines(service.name)}
        intro={detail.intro}
        image={service.image}
        alt={service.alt}
      >
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <Button href={business.phone.href} variant="solid" icon="phone">
            {business.phone.display}
          </Button>
          <Button href="/contact">Request an estimate</Button>
        </div>
      </PageHero>

      <section className="section-y bg-ink" aria-labelledby="service-work-heading">
        <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="What we do"
              id="service-work-heading"
              label={detail.heading}
              size="md"
              lines={[detail.heading]}
            />
            <p className="lede mt-10 max-w-md" data-reveal="fade">
              {detail.body}
            </p>
          </div>
          <div className="lg:col-span-7">
            <ImageReveal
              src={service.image}
              alt={service.alt}
              className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-[16/11]"
              sizes="(min-width: 1024px) 58vw, 100vw"
              parallax={0.1}
            />
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line-soft bg-ink-2" aria-labelledby="service-points-heading">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
          <SectionHeading
            index="02"
            eyebrow="Common requests"
            id="service-points-heading"
            label="What you can ask us about."
            size="md"
            className="lg:col-span-5"
            lines={["What you can", <span key="a" className="serif-accent text-accent">ask us about.</span>]}
          />
          <ol className="border-t border-line lg:col-span-6 lg:col-start-7" data-stagger>
            {detail.points.map((point, i) => (
              <li key={point} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6">
                <span className="eyebrow pt-1.5 text-accent">{pad(i + 1)}</span>
                <p className="text-lg leading-relaxed text-bone/90">{point}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y bg-ink" aria-labelledby="related-heading">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            eyebrow="Related services"
            id="related-heading"
            label="More ways we can help."
            size="md"
            className="lg:col-span-7"
            lines={["More ways", <span key="h" className="serif-accent text-accent">we can help.</span>]}
          />
          <div className="flex flex-wrap gap-4 lg:col-span-5" data-reveal="fade">
            {related.map((item) => (
              <Button key={item.slug} href={`/services/${item.slug}`}>
                {item.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line-soft bg-ink-2" aria-labelledby="service-cta-heading">
        <div className="shell text-center">
          <h2 id="service-cta-heading" className="display-md">
            Ready to talk about your vehicle?
          </h2>
          <p className="lede mx-auto mt-6 max-w-xl">
            Call {business.phone.display} or send us a message. Free bodywork estimates are available.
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
