import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { shopGallery } from "@/data/gallery";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Shop Gallery",
  description:
    "A look inside Walt's Country Motors in Colchester, CT — repair bays, lifts, brakes and vehicles being serviced.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />

      <PageHero
        eyebrow="Gallery · Colchester, CT"
        label="Inside the shop."
        lines={["Inside", <span key="s" className="serif-accent text-accent">the shop.</span>]}
        intro="A look at the work and the workspace at Walt's Country Motors."
        image="/images/walts/mechanic-suv.jpg"
        alt="Technician inspecting a white SUV with the hood open in a repair bay"
      />

      <section className="section-y bg-ink">
        <div className="shell">
          <SectionHeading
            index="01"
            eyebrow="From the shop floor"
            id="gallery-heading"
            label="Vehicles we work on."
            size="md"
            lines={["Vehicles we", <span key="w" className="serif-accent text-accent">work on.</span>]}
          />
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-mute" data-reveal="fade">
            Images published on the official Walt&apos;s Country Motors website.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shopGallery.map((image, i) => (
              <ImageReveal
                key={image.src}
                src={image.src}
                alt={image.alt}
                className="aspect-square"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                priority={i < 3}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
