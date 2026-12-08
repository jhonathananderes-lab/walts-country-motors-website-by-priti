import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { business, fullAddress } from "@/data/business";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Walt's Country Motors",
  description:
    "Contact Walt's Country Motors at 429 New London Rd, Colchester, CT 06415. Call (860) 537-1178 or email sales@waltscountrymotors.com.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactSection index="01" as="h1" />
      <section aria-label="Map" className="bg-ink pb-24">
        <div className="shell">
          <div className="relative aspect-[4/5] overflow-hidden border border-line sm:aspect-[16/9] lg:aspect-[21/8]" data-reveal="clip">
            <iframe
              title={`Map showing ${business.name} at ${fullAddress}`}
              src={business.mapEmbedUrl}
              className="absolute inset-0 h-full w-full [filter:grayscale(1)_invert(0.92)_contrast(0.9)]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-mute">{fullAddress}</p>
            <a
              href={business.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line eyebrow text-bone"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
